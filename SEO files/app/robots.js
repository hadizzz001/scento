import { storefront, isProduction } from './seo-launch-policy.mjs';
export default function robots() {
  if (!isProduction()) return {rules: {userAgent: '*', disallow: '/'}};
  return {rules: {userAgent: '*', allow: '/', disallow: ['/checkout', '/api/']},
          sitemap: storefront + '/sitemap.xml'};
}
