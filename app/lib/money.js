// Money in the bag, checkout, WhatsApp message and staff email.
// Multiplying prices in JavaScript leaves tiny errors (6.60 × 3 = 19.799999999999997),
// so every amount is rounded to the cent and shown with 2 decimals ("19.80").

/** Delivery of one order, in USD: the pages, the orders, the emails and Google all use this one. */
export const DELIVERY_FEE = 5;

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
