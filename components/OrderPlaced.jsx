"use client";
import { useCallback, useEffect, useState } from 'react';
import WhatsAppLink from './WhatsAppLink';
import { WhatsAppLogo } from './WhatsAppIcon';

const KEY = 'placed-order';

/**
 * The order just placed ({ oid, text }), until a new bag is started. Kept for
 * this browser tab, because a phone may load the page again when the customer
 * comes back from WhatsApp.
 */
export function usePlacedOrder(cart) {
  const [order, setOrder] = useState(null);
  const hasBag = cart && cart.length > 0; // undefined until the bag is known

  useEffect(() => {
    if (hasBag === undefined) return;
    if (hasBag) setOrder(null);
    try {
      if (hasBag) sessionStorage.removeItem(KEY);
      const saved = sessionStorage.getItem(KEY);
      if (saved) setOrder(JSON.parse(saved));
    } catch (e) {
      // Storage blocked: the confirmation then lasts until the page is closed.
    }
  }, [hasBag]);

  const place = useCallback((placed) => {
    try { sessionStorage.setItem(KEY, JSON.stringify(placed)); } catch (e) {}
    setOrder(placed);
  }, []);

  return [order, place];
}

/** "Your order is placed", with a button that opens WhatsApp on every phone. */
const OrderPlaced = ({ order }) => {
  // The order button is at the end of a long page; the confirmation is at the top.
  useEffect(() => window.scrollTo({ top: 0, behavior: 'instant' }), []);

  return (
    <div className="Checkout_Empty" style={{ marginTop: '2em', padding: '32px 16px' }} role="status">
      <p style={{ margin: '0 0 12px', fontSize: '26px', lineHeight: 1.3, fontWeight: 700 }}>Thank you! Your order is placed.</p>
      {order.oid && <p style={{ fontSize: '18px', marginBottom: '12px' }}>Order #{order.oid}</p>}
      <p style={{ maxWidth: '420px', margin: '0 auto 24px' }}>
        Last step: send it to us on WhatsApp. If WhatsApp did not open by itself, tap the button.
      </p>
      <WhatsAppLink
        button="order placed"
        text={order.text}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
          width: '100%', maxWidth: '360px', minHeight: '56px', margin: '0 auto 28px',
          borderRadius: '6px', backgroundColor: '#128c7e', color: '#fff',
          fontSize: '18px', fontWeight: 700, textDecoration: 'none',
        }}
      >
        <WhatsAppLogo width={26} height={26} />
        Open WhatsApp
      </WhatsAppLink>
      <a href="/shop" style={{ color: '#000', textDecoration: 'underline' }}>Continue shopping</a>
    </div>
  );
};

export default OrderPlaced;
