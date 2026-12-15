"use client";
import { useCart } from '../app/context/CartContext';
import { useState } from 'react';
import { isPerTe, PER_TE_MINIMUM } from '../app/lib/perTeList';
import { money, unitPrice } from '../app/lib/money';

const DELIVERY_FEE = 5;

const WhatsAppButton = ({ inputs, items, total, delivery, code }) => {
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
    }

    // Open the WhatsApp tab now, while the tap still counts (phones block tabs
    // opened later). It goes to WhatsApp only once the order is saved and its
    // stock is taken, so an order can never be sent for pieces that are gone.
    const tab = window.open('', '_blank');
    try { tab && tab.document.write('<p style="font-family:sans-serif;padding:24px">Placing your order…</p>'); } catch (e) {}
    setPlacing(true);
    setError(null);
    try {
      const res = await fetch("/api/sendOrder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, inputs, total, delivery: DELIVERY_FEE, code }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (tab) tab.close();
        setError(
          res.status === 409 && Array.isArray(data.short) && data.short.length
            ? stockMessage(data.short)
            : 'We could not place your order. Please try again.'
        );
        return;
      }

      const url = createWhatsAppURL(inputs, items, total, DELIVERY_FEE, code, subtotal, data.oid);
      sendStaffEmail();
      clearCart();
      if (tab && !tab.closed) {
        try { tab.opener = null; } catch (e) {}
        tab.location.href = url;
        alert("Order placed successfully!");
      } else {
        window.location.href = url; // the browser did not open a tab: go to WhatsApp here
      }
    } catch (err) {
      console.error("Error processing order:", err);
      if (tab) tab.close();
      setError('We could not place your order. Please check your connection and try again.');
    } finally {
      setPlacing(false);
    }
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

// "Lattafa: only 1 left · Dior Sauvage: sold out"
const stockMessage = (short) =>
  'Sorry, someone just ordered some of these: ' +
  short.map((s) => `${s.title || 'an item'}: ${s.left > 0 ? `only ${s.left} left` : 'sold out'}`).join(' · ') +
  '. Please update your bag, then order again.';

const createWhatsAppURL = (inputs, items, total, delivery, code, subtotal, oid) => {
  const { country, city, apt, address, fname, lname, phone, email } = inputs;
 


  // Formatting the message
  const message = `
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
      - Image: ${item.img[0]} 
    `).join('\n')}

    Subtotal: $${subtotal.toFixed(2)}
    Delivery fee: $${delivery}
    *Total Amount:* $${total}
  `;

  const encodedMessage = encodeURIComponent(message);
  const phoneNumber = '96176334886';
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};
