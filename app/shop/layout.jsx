import { shopMetadata } from '../seo-launch-policy.mjs';
// The Shop page's own title and description in Google.
export const metadata = shopMetadata();
export default function ShopLayout({ children }) { return children; }
