import { storefront, isProduction, productPath } from './seo-launch-policy.mjs';
import { perfumeIndex } from './lib/catalogue';
// https://scentodiitalia.com/sitemap.xml: the pages Google is asked to visit. Every
// perfume of the Shop is in it; one added or deleted in the dashboard is updated here
// by itself (Netlify remakes this file at most every 5 minutes, like the Shop).
export const revalidate = 300;
export default async function sitemap() {
  if (!isProduction()) return [];
  const perfumes = await perfumeIndex();
  return ['/', '/shop', ...perfumes.map(p => productPath(p.id))]
    .map(path => ({url: storefront + path}));
}
