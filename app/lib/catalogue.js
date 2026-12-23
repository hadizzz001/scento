// The perfumes the Shop and Home pages put in their HTML. They are read on the
// server, so search engines (and visitors without JavaScript) get real links to
// every perfume. Same queries as the /api/productsz, /api/products and
// /api/category routes, and the same toPublic(): no internal codes reach the page.
import clientPromise from './mongodb';
import { toPublic } from './internalCodes';

const NOT_TRAYS = { category: { $ne: 'Pool Trays' } };
const db = async () => (await clientPromise).db('test');
// What a page may hand to the browser: plain values (ids as text), like the API's JSON.
const plain = (data) => JSON.parse(JSON.stringify(data));

// During `next build` a database problem must not stop the deploy: the list stays
// empty and the page loads its perfumes in the browser, as it did before. When
// Netlify remakes a page later, an error keeps the last good copy online instead.
async function read(what, get, fallback) {
  try {
    return await get();
  } catch (error) {
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    console.error(`Building the page without ${what}:`, error.message);
    return fallback;
  }
}

/** Page 1 of the Shop, as /api/productsz?page=1&limit=10 gives it. */
export const shopFirstPage = (limit = 10) =>
  read('the Shop\'s first page', async () => {
    const products = (await db()).collection('Product');
    const [total, list] = await Promise.all([
      products.countDocuments(NOT_TRAYS),
      products
        .find(NOT_TRAYS)
        .limit(limit)
        .project({ title: 1, description: 1, category: 1, img: 1, price: 1, discount: 1, type: 1, stock: 1, color: 1 })
        .toArray(),
    ]);
    return { products: plain(toPublic(list)), totalPages: Math.ceil(total / limit) };
  }, null);

/** The newest perfumes: the Home page's "Latest Products" (the first 10 of /api/products). */
export const latestProducts = (count = 10) =>
  read('the latest perfumes', async () => {
    const list = await (await db())
      .collection('Product')
      .find(NOT_TRAYS)
      .sort({ _id: -1 })
      .limit(count)
      .project({ title: 1, description: 1, category: 1, img: 1, price: 1, discount: 1 })
      .toArray();
    // A tile shows the first picture only.
    return plain(toPublic(list)).map((p) => ({ ...p, img: Array.isArray(p.img) ? p.img.slice(0, 1) : p.img }));
  }, null);

/** Every perfume of the Shop, A to Z: [{ id, title }], for plain links. */
export const perfumeIndex = () =>
  read('the list of perfumes', async () => {
    const list = await (await db()).collection('Product').find(NOT_TRAYS).project({ title: 1 }).toArray();
    return list
      .map((p) => ({ id: String(p._id), title: String(p.title ?? '').trim() }))
      .filter((p) => p.title)
      .sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }));
  }, []);

/** The Shop's category filter, as /api/category gives it. */
export const shopCategories = () =>
  read('the categories', async () => {
    const list = await (await db())
      .collection('Category')
      .find({ name: { $ne: 'Pool Trays' } })
      .sort({ id: 1 })
      .toArray();
    return plain(list.map(({ id, name }) => ({ id, name })));
  }, null);
