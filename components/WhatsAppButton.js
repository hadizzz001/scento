"use client";
import { useCart } from '../app/context/CartContext';
import { useState } from 'react';
import { flushSync } from 'react-dom';
import { isPerTe, notOnSale, PER_TE_MINIMUM } from '../app/lib/perTeList';
import { trackSale } from '../app/lib/analytics';
import { DELIVERY_FEE, money, unitPrice } from '../app/lib/money';
import { openWhatsApp } from '../app/lib/whatsapp';
import { isPreview } from '../app/seo-launch-policy.mjs';

/** `onPlaced` shows the order ({ oid, text }) as placed, with a WhatsApp button of its own. */
const WhatsAppButton = ({ inputs, items, total, delivery, code, onPlaced }) => {
  const { clearCart, subtotal } = useCart();
  const [error, setError] = useState(null);
  const [placing, setPlacing] = useState(false);

  // The staff email must not hold up the customer. keepalive lets it finish even
  // if this page closes when WhatsApp opens (it allows up to 64 KB; a bigger bag
  // is sent the normal way).
  const sendStaffEmail = () => {
    const body = JSON.stringify({ items, inputs, subtotal, delivery: DELIVERY_FEE, total });
    const send = (keepalive) =>
      fetch("/api/sendEmail3", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive });
    send(true)
      .catch(() => send(false))
      .then((res) => { if (!res.ok) console.error("Order email failed:", res.status); })
      .catch((err) => console.error("Order email failed:", err));
  };

  // Saves the order. WhatsApp opens only once its stock is taken, so an order can
  // never be sent for pieces that are gone. Returns its number, or the error.
  const saveOrder = async () => {
    try {
      const res = await fetch("/api/sendOrder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, inputs, total, delivery: DELIVERY_FEE, code }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) return { oid: data.oid };
      return {
        error:
          res.status === 409 && Array.isArray(data.short) && data.short.length
            ? stockMessage(data.short)
            : 'We could not place your order. Please try again.',
      };
    } catch (err) {
      console.error("Error processing order:", err);
      return { error: 'We could not place your order. Please check your connection and try again.' };
    }
  };

  const handleClick = async () => {
    if (placing) return; // one tap, one order
    if (!validateInputs(inputs)) {
      setError('Please fill the required fields and on the right format.');
      return;
    }

    // A Per Te line must carry the customer's chosen fragrances (at least 3,
    // one per bottle). A bag saved before the dropdown existed has none.
    const perTeLine = (items || []).find((it) => isPerTe(it));
    if (perTeLine) {
      const n = Array.isArray(perTeLine.perTeChoices) ? perTeLine.perTeChoices.length : 0;
      if (n < PER_TE_MINIMUM || n !== Number(perTeLine.quantity)) {
        setError('Please choose your Per Te fragrances: remove Scento Per Te from your bag and add it again from its page.');
        return;
      }
      // Chosen some time ago, and no longer on sale since.
      const gone = [...new Set(perTeLine.perTeChoices.filter(notOnSale))];
      if (gone.length) {
        setError(`Sorry, no longer available: ${gone.join(', ')}. Please remove Scento Per Te from your bag and choose again.`);
        return;
      }
    }

    setPlacing(true);
    setError(null);
    const { oid, error: problem } = await saveOrder();
    if (problem) {
      setError(problem);
      setPlacing(false);
      return;
    }

    // The order is saved: from here on nothing may ask the customer to order again.
    const text = orderMessage(inputs, items, total, DELIVERY_FEE, subtotal, oid);
    trackSale({ oid, items, total });
    sendStaffEmail();
    // Empty the bag and show "Your order is placed" before the phone changes to WhatsApp.
    flushSync(() => {
      clearCart();
      onPlaced({ oid, text });
    });
    openWhatsApp(text);
  };

  const validateInputs = (inputs) => {
    const { country, city, address, fname, lname, phone, email } = inputs;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return (
      country &&
      city &&
      address &&
      fname &&
      lname &&
      phone &&
      email &&
      emailRegex.test(email)
    );
  };


  return (
    <div className='container'>
      {error && <div className='myBB3'>{error}</div>}
      <span className="ProvidersSingleProduct--selected">
        <button onClick={handleClick} type="button" className="AddToCart HtmlProductAddToCart" style={{ borderRadius: "0" }} disabled={placing} aria-busy={placing}>
          <span>{placing ? 'Placing your order…' : 'Order Now!'}</span>
        </button>
      </span>
    </div>
  );
};

export default WhatsAppButton;

// "Lattafa: only 1 left · Dior Sauvage: sold out". `why`: it must not be ordered now ("coming soon").
const stockMessage = (short) =>
  (short.some((s) => s.why) ? 'Sorry, some of these cannot be ordered now: ' : 'Sorry, someone just ordered some of these: ') +
  short.map((s) => `${s.title || 'an item'}: ${s.why ? s.why.toLowerCase() : s.left > 0 ? `only ${s.left} left` : 'sold out'}`).join(' · ') +
  '. Please update your bag, then order again.';

// The order as the staff reads it in WhatsApp.
const orderMessage = (inputs, items, total, delivery, subtotal, oid) => {
  const { country, city, apt, address, fname, lname, phone, email } = inputs;

  return `${isPreview() ? '\n    *TEST from the website preview: this is not an order.*\n' : ''}
    *Customer Information:*
    Email: ${email}
    Name: ${fname} ${lname}
    Phone: ${phone}
    Country: ${country}
    City: ${city}
    Address: ${address}
    Apt-floor: ${apt}


    *Order Details:*${oid ? ` (order #${oid})` : ''}
    ${items.map((item, index) => `
      Item ${index + 1}:
      - Name: ${item.title}
      - Quantity: ${item.quantity}${Array.isArray(item.perTeChoices) && item.perTeChoices.length ? `
      - Fragrances: ${item.perTeChoices.join(', ')}` : ''}
      - Price: $${money(unitPrice(item))}

      - Color: ${item.selectedColor}
      - Size: ${item.selectedSize}
      - Image: ${item.img?.[0] ?? ''}
    `).join('\n')}

    Subtotal: $${subtotal.toFixed(2)}
    Delivery fee: $${delivery}
    *Total Amount:* $${total}
  `;
};
