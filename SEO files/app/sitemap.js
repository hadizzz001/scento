import { storefront, isProduction, winterProductIds } from './seo-launch-policy.mjs';
export default function sitemap() {
  if (!isProduction()) return [];
  return ['/', '/shop', ...winterProductIds.map(id => '/product?id=' + id)]
    .map(path => ({url: storefront + path}));
}
