// Money in the bag, checkout, WhatsApp message and staff email.
// Multiplying prices in JavaScript leaves tiny errors (6.60 × 3 = 19.799999999999997),
// so every amount is rounded to the cent and shown with 2 decimals ("19.80").

import { isPreview } from '../seo-launch-policy.mjs';

/** Delivery of one order, in USD: the pages, the orders, the emails and Google all use this one. */
export const DELIVERY_FEE = 5;
/** The delivery text approved by the client (29 December 2026): the same words on every page. */
export const DELIVERY_TEXT = `Delivery in Lebanon: $${DELIVERY_FEE} per order`;

/** Midnight on 1 January 2027 in Beirut. */
export const NEW_YEAR_2027 = Date.parse('2027-01-01T00:00:00+02:00');
/** The time, for everything that changes on that day. A preview is already there. */
export const now = () => (isPreview() ? Math.max(Date.now(), NEW_YEAR_2027) : Date.now());

// From midnight on 1 January 2027 in Beirut, everything sold at $6.60 (Rusace, Scento Privé,
// Scento Per Te) costs $7.00. It starts by itself: no deploy, no change in the dashboard. A
// product saved at 7.00 stays 7.00. The dashboard has the same rule (its app/utils/newPrice.js).
const NEW_PRICE = { from: NEW_YEAR_2027, was: 6.6, now: '7.00' };

/** A product, or a line of the bag, at today's price. */
export const withPriceNow = (item) =>
  now() >= NEW_PRICE.from && Number(item?.discount) === NEW_PRICE.was ? { ...item, discount: NEW_PRICE.now } : item;

/** Rounds to the cent: 19.799999999999997 → 19.8. Anything that is not a number counts as 0. */
export const roundCents = (n) => {
  const x = Number(n);
  return Number.isFinite(x) ? Math.round(Number((x * 100).toPrecision(15))) / 100 : 0;
};

/** "19.80" */
export const money = (n) => roundCents(n).toFixed(2);

/** Price of one piece: the chosen size's price, otherwise the product's price. */
export const unitPrice = (item) => {
  const colorObj = Array.isArray(item?.color) ? item.color.find((c) => c.color === item.selectedColor) : null;
  const sizeObj = item?.selectedSize && Array.isArray(colorObj?.sizes) ? colorObj.sizes.find((s) => s.size === item.selectedSize) : null;
  return roundCents(sizeObj?.price ?? item?.discount);
};

/** Price × quantity for one line of the bag, rounded to the cent. */
export const lineTotal = (item, quantity) => roundCents(unitPrice(item) * (Number(quantity) || 1));
