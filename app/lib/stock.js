import { ObjectId } from 'mongodb';
import { onHold } from './internalCodes';

// ONE STOCK for the website and the SCENTO ONE sales portal: the `stock` of each
// product in this database. The dashboard sets it; website orders (here) and
// portal sales orders lower it on the server.
//
// Every change is a "compare and set": the new number is written only if the
// stock is still the number just read. Two orders at the same moment can never
// both take the same last pieces: the second one reads again and sees what is
// really left. Server-only: never import this from a page or component.

const TRIES = 8;

const toId = (id) => (ObjectId.isValid(String(id || '')) ? new ObjectId(String(id)) : null);

// Single products keep their stock as text ("12").
async function changeSingle(col, _id, delta) {
  for (let i = 0; i < TRIES; i++) {
    const doc = await col.findOne({ _id }, { projection: { stock: 1 } });
    if (!doc) return { ok: false, left: 0 };
    const have = parseInt(doc.stock, 10);
    const base = Number.isFinite(have) ? have : 0;
    if (delta < 0 && (!Number.isFinite(have) || base + delta < 0)) return { ok: false, left: Math.max(0, base) };
    const res = await col.updateOne({ _id, stock: doc.stock }, { $set: { stock: String(base + delta) } });
    if (res.matchedCount === 1) return { ok: true, left: base + delta };
    // Someone changed it in between: read it again.
  }
  // It kept changing (many orders at the same moment): not "sold out", just busy.
  return { ok: false, left: null, busy: true };
}

// Collection products keep a number per colour, or per colour and size.
async function changeVariant(col, _id, color, size, delta) {
  const need = delta < 0 ? { qty: { $gte: -delta } } : {};
  const res = size
    ? await col.updateOne(
        { _id, color: { $elemMatch: { color, sizes: { $elemMatch: { size, ...need } } } } },
        { $inc: { 'color.$[c].sizes.$[s].qty': delta } },
        { arrayFilters: [{ 'c.color': color }, { 's.size': size }] },
      )
    : await col.updateOne({ _id, color: { $elemMatch: { color, ...need } } }, { $inc: { 'color.$.qty': delta } });
  if (res.matchedCount === 1) return { ok: true };
  const doc = await col.findOne({ _id }, { projection: { color: 1 } });
  const c = Array.isArray(doc?.color) ? doc.color.find((x) => x.color === color) : null;
  const s = size && Array.isArray(c?.sizes) ? c.sizes.find((x) => x.size === size) : null;
  return { ok: false, left: Math.max(0, parseInt(size ? s?.qty : c?.qty, 10) || 0) };
}

// Is there enough? For an order that is only tried (a preview): the stock is read, never changed.
function enough(product, { type, color, size, qty }) {
  const c = Array.isArray(product.color) ? product.color.find((x) => x.color === color) : null;
  const count = type === 'single' ? product.stock : size ? c?.sizes?.find((x) => x.size === size)?.qty : c?.qty;
  const left = Math.max(0, parseInt(count, 10) || 0);
  return { ok: left >= qty, left };
}

async function change(col, take, delta) {
  if (take.type === 'single') return changeSingle(col, take._id, delta);
  return changeVariant(col, take._id, take.color, take.size, delta);
}

// Takes the stock for every line of a website order, all or nothing.
// Returns { ok: true, taken }, { ok: false, short: [{ _id, title, wanted, left, why }] },
// or { ok: false, busy: true } (try again in a moment). `why`: the product must not be
// ordered now, whatever is left (onHold.js). `tryOnly`: the same answer, but nothing is taken.
export async function takeStock(db, items, { tryOnly = false } = {}) {
  const col = db.collection('Product');
  const taken = [];
  const short = [];
  let busy = false;
  for (const it of Array.isArray(items) ? items : []) {
    const _id = toId(it && it._id);
    const qty = parseInt(it && it.quantity, 10);
    const title = String((it && it.title) || '');
    const product = _id && qty > 0 ? await col.findOne({ _id }, { projection: { img: 0 } }) : null;
    if (!product) {
      short.push({ _id: String((it && it._id) || ''), title, wanted: qty || 0, left: 0 });
      continue;
    }
    const why = onHold(product);
    if (why) {
      short.push({ _id: String(_id), title, wanted: qty, left: 0, why });
      continue;
    }
    // The product's type comes from the database, not from the browser.
    const take =
      product.type === 'single'
        ? { _id, type: 'single', qty }
        : { _id, type: product.type, color: String(it.selectedColor || ''), size: it.selectedSize ? String(it.selectedSize) : '', qty };
    const r = tryOnly ? enough(product, take) : await change(col, take, -qty);
    if (r.ok) taken.push(take);
    else if (r.busy) busy = true;
    else short.push({ _id: String(_id), title, wanted: qty, left: r.left ?? 0 });
  }
  if (short.length || busy) {
    if (!tryOnly) await giveBack(db, taken);
    return busy ? { ok: false, busy: true } : { ok: false, short };
  }
  return { ok: true, taken: taken.map((t) => ({ ...t, _id: String(t._id) })) };
}

// Puts back stock that was taken (an order that could not be saved).
export async function giveBack(db, taken) {
  const col = db.collection('Product');
  for (const t of Array.isArray(taken) ? taken : []) {
    const _id = toId(t && t._id);
    const qty = parseInt(t && t.qty, 10);
    if (!_id || !(qty > 0)) continue;
    try {
      const r = await change(col, { ...t, _id }, qty);
      if (!r.ok) console.error('Could not give back stock', String(_id), qty);
    } catch (error) {
      console.error('Could not give back stock', String(_id), qty, error);
    }
  }
}
