// What search engines may see. Only the live site is open to them: Netlify sets
// CONTEXT=production when it builds it. Previews and `npm run dev` stay closed.
export const storefront = 'https://scentodiitalia.com';
export const isProduction = () => process.env.CONTEXT === 'production';
// A Netlify preview (branch deploy, deploy preview): the website as it will be on 1 January 2027
// (see now() in lib/money.js). An order there is only tried: nothing is saved, no stock is taken
// and no email leaves. `npm run dev` has no CONTEXT: it works like the live site.
export const isPreview = () => Boolean(process.env.CONTEXT) && !isProduction();
export const productPath = (id) => '/product?id=' + id;
// Search results, related perfumes and the footer's categories are loaded in the browser
// from these addresses. Google must be allowed to read them, or it sees those parts empty.
export const catalogueData = ['/api/products', '/api/category', '/api/stock'];
// For a page's metadata: its one official address (canonical) on the live site,
// "do not index" everywhere else.
export const indexing = (path) => isProduction()
  ? { alternates: {canonical: storefront + path} }
  : { robots: {index:false, follow:false} };
export const shopMetadata = () => ({
  title: { absolute: 'Affordable 35 mL Perfume in Lebanon | Scento d’Italia' },
  description: 'Explore Scento d’Italia’s 35 mL perfumes from $5, including fresh, floral and woody scents. Delivery in Lebanon: $5 per order.',
  ...indexing('/shop'),
});
