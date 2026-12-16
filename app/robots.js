import { storefront, isProduction, catalogueData } from './seo-launch-policy.mjs';
// https://scentodiitalia.com/robots.txt: orders, emails and the checkout stay closed.
export default function robots() {
  if (!isProduction()) return {rules: {userAgent: '*', disallow: '/'}};
  return {rules: {userAgent: '*', allow: ['/', ...catalogueData], disallow: ['/checkout', '/api/']},
          sitemap: storefront + '/sitemap.xml'};
}
