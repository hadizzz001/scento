import { ObjectId } from 'mongodb';
import { extractSku } from './internalCodes';

// Server-only: attach each cart item's SDI code for the staff copy of an order.
// The code is read on the server (SCENTO ONE list first, then the database),
// never trusted from the browser. If anything here fails, the order still goes
// through: the item just gets the SCENTO ONE code, or an empty code.
export async function addSkus(db, items) {
  if (!Array.isArray(items) || items.length === 0) return items;

  let skuById = new Map();
  try {
    const ids = items
      .map((it) => it && it._id)
      .filter((id) => typeof id === 'string' && ObjectId.isValid(id))
      .map((id) => new ObjectId(id));

    const products = ids.length
      ? await db
          .collection('Product')
          .find({ _id: { $in: ids } }, { projection: { sku: 1, description: 1 } })
          .toArray()
      : [];

    skuById = new Map(products.map((p) => [String(p._id), extractSku(p)]));
  } catch (error) {
    console.error('Could not look up SDI codes; continuing without the database:', error);
  }

  return items.map((it) => {
    const id = String((it && it._id) || '');
    return { ...it, sku: skuById.get(id) || extractSku({ _id: id }) || '' };
  });
}
