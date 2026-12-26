import { sendGAEvent } from '@next/third-parties/google';
import { isProduction } from '../seo-launch-policy.mjs';
import { DELIVERY_FEE, roundCents, unitPrice } from './money';

// Google Analytics 4 > Admin > Data streams > the website > "Measurement ID" (G-…).
// It is public, like the WhatsApp number. Empty: nothing is measured.
const MEASUREMENT_ID = '';

// Only the live site: previews and `npm run dev` would add visits and sales that are not real.
export const gaId = isProduction() ? MEASUREMENT_ID : '';

const send = (event, details) => {
  if (gaId) sendGAEvent('event', event, details);
};

/**
 * A SALE: an order that is saved and has its number. Google counts a number once.
 * `value` is what the customer pays for the perfumes; the delivery is apart, in `shipping`.
 */
export const trackSale = ({ oid, items, total }) =>
  send('purchase', {
    transaction_id: String(oid),
    currency: 'USD',
    value: roundCents(Number(total) - DELIVERY_FEE),
    shipping: DELIVERY_FEE,
    items: items.map((item) => ({
      item_id: item._id,
      item_name: item.title.replace(/\s+/g, ' ').trim(),
      item_category: item.category,
      price: unitPrice(item),
      quantity: Number(item.quantity) || 1,
    })),
  });

/** A tap on a WhatsApp button: a contact, never a sale. `button` says which one. */
export const trackWhatsApp = (button) => send('whatsapp_click', { button });
