import { withBrand } from './brand';
import { withPriceNow } from './money';
import { holdOn } from './onHold';
import { SCENTO_ONE_CODES } from './scentoOneCodes';
// Internal product codes (SDI codes like SDIG023, Per Te refs like PT-058, and
// barcodes) are for staff only. Everything the shop sends to a customer's
// browser must go through toPublic() so these codes never leave the server.

// SDI codes: SDI + 1–2 letters + 3 digits (SDIL001, SDIG016, SDIU059 ...)
const SDI_RE = /\bSDI[A-Z]{1,2}\d{3}\b/i;

/** The words of a description, one line per paragraph, without its tags. */
export const textOf = (html) =>
  String(html || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h\d)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ');

// The SDI code of a product: the SCENTO ONE code for it if there is one,
// otherwise the `sku` field, otherwise the first SDI code in the description.
export function extractSku(product) {
  if (!product) return '';
  const official = SCENTO_ONE_CODES[String(product._id || product.id || '')];
  if (official) return official;
  if (product.sku && String(product.sku).trim()) return String(product.sku).trim().toUpperCase();
  const m = textOf(product.description).match(SDI_RE);
  return m ? m[0].toUpperCase() : '';
}

// Remove internal codes and barcodes from a description before customers see it.
// Handles every format used in the dashboard, e.g. "<p>SDIG071</p><p>5282033071</p>",
// "SDIU093 5282033093 35 ML EDP ...", "Item #: SDIL047" and "Item Code:&nbsp;5282033029".
const SP = '(?:\\s|&nbsp;)*';
const CODE = '(?:SDI[A-Z]{1,2}\\d{3}|PT-\\d{3}|\\d{8,14})';
// A label such as "Item #:", "Item#", "Item Code:", "Item code", "SKU:", "Barcode:" followed by a code.
// Each optional part carries its own spaces, so a long run of spaces can only be read one way: this
// runs on every description of every product request, and must stay fast on odd text.
const LABELLED = new RegExp(
  '\\b(?:item(?:' + SP + '(?:#|no\\.?|number))?(?:' + SP + 'code)?|sku|bar' + SP + 'code|code)(?:' + SP + '[:#])?' + SP + CODE + '\\b',
  'gi',
);
const BARE_CODE = /\bSDI[A-Z]{1,2}\d{3}\b|\bPT-\d{3}\b/gi;
const BARE_BARCODE = /\b\d{10,14}\b/g;
// A paragraph left holding only a label and punctuation, like "<p>Item #:</p>"
const LEFTOVER_LABEL = /^(?:item(?:\s*(?:#|no\.?|number|code))*|sku|bar\s*code|code)?[\s:#/|·,-]*$/i;

export function stripInternalCodes(html) {
  if (!html) return html;
  let out = String(html)
    .replace(LABELLED, ' ')
    .replace(BARE_CODE, ' ')
    .replace(BARE_BARCODE, ' ');

  // Drop paragraphs / list items that are now empty or only a leftover label.
  out = out.replace(/<(p|div|li)(\s[^>]*)?>([\s\S]*?)<\/\1>/gi, (block, _tag, _attrs, inner) => {
    if (/<br\s*\/?>/i.test(inner) && textOf(inner).trim() === '') return block; // keep deliberate blank lines
    const text = textOf(inner).replace(/\s+/g, ' ').trim();
    return LEFTOVER_LABEL.test(text) ? '' : block;
  });

  // Plain-text descriptions: drop lines that are now empty or only a label.
  if (!/<[a-z][\s\S]*>/i.test(out)) {
    out = out
      .split('\n')
      .filter((line) => !LEFTOVER_LABEL.test(line.trim()) || line.trim() === '')
      .join('\n');
  }

  // Tidy the spaces left where codes were removed.
  return out
    .replace(/(?:&nbsp;| ){2,}/g, ' ')
    .replace(/(<(?:p|div|li|strong|em|b|i|span)(?:\s[^>]*)?>) +/gi, '$1')
    .replace(/ +(<\/(?:p|div|li|strong|em|b|i|span)>)/gi, '$1')
    .replace(/^\s*\n+/, '');
}

export function toPublicProduct(product) {
  if (!product || typeof product !== 'object') return product;
  const { sku, perTeStaff, ...rest } = product; // never send staff-only fields
  if (typeof rest.description === 'string') {
    rest.description = stripInternalCodes(rest.description);
  }
  return rest;
}

/** Why a product must not be ordered now ('Coming Soon', 'Out of Stock'), otherwise '' (see onHold.js). */
export const onHold = (product) => holdOn(extractSku(product), textOf(product?.description), product?.title);

// A product on sale is shown with its full name and at today's price. The lines of an
// order are not (toPublicOrder below): they keep the name and the price of that day.
// One that must not be ordered now says why in `notOnSale`, and never how many are left.
const forSale = (product) => {
  const shown = withPriceNow(toPublicProduct(product));
  if (typeof shown?.title !== 'string') return shown;
  const notOnSale = onHold(product);
  return { ...shown, title: withBrand(shown.title), ...(notOnSale && { notOnSale, stock: '0' }) };
};

// Accepts whatever a route is about to return: one product, a list of
// products, or an object like { products: [...] } / { product: {...} }.
export function toPublic(data) {
  if (Array.isArray(data)) return data.map(forSale);
  if (data && typeof data === 'object') {
    if (Array.isArray(data.products)) return { ...data, products: data.products.map(forSale) };
    if (data.product && typeof data.product === 'object') return { ...data, product: forSale(data.product) };
    if ('description' in data || 'sku' in data) return forSale(data);
  }
  return data;
}

// For orders returned to a browser: remove the staff-only codes from each item.
export function toPublicOrder(order) {
  if (!order || typeof order !== 'object') return order;
  // Staff only: why and by whom an order was cancelled or deleted, and the products
  // removed from it (they carry SDI codes). Written by the dashboard and SCENTO ONE.
  const { archived: _archived, removed: _removed, ...out } = order;
  if (Array.isArray(out.userInfo)) out.userInfo = out.userInfo.map(toPublicProduct);
  return out;
}
