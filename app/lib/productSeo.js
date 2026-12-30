// What Google, WhatsApp and Facebook read about one perfume. Everything comes from the
// product as customers see it (see toPublic): never an SDI code, never a stock count.
import { indexing, productPath, storefront } from '../seo-launch-policy.mjs';
import { cldUrl } from './cloudinary';
import { textOf } from './internalCodes';
import { DELIVERY_FEE, DELIVERY_TEXT, money } from './money';

const oneLine = (text) => String(text ?? '').replace(/\s+/g, ' ').trim();

// "<p>35 ML</p><p>EDP</p><p>Rose, Musk</p>" → "35 ML, EDP, Rose, Musk"
const details = (product) =>
  textOf(product.description).replace(/&amp;/g, '&').split('\n').map(oneLine).filter(Boolean).join(', ');

// The price asked for one piece; for a collection, its cheapest size.
const priceOf = ({ color, discount }) => {
  const sizes = (color || []).flatMap((c) => c.sizes || []).map((s) => Number(s.price));
  return money(sizes.length ? Math.min(...sizes) : discount);
};

/** The page's title, description, official address and sharing preview. */
export function productMetadata(product) {
  const name = oneLine(product.title);
  const path = productPath(product._id);
  const title = `${name} | Perfume in Lebanon`;
  const description =
    [product.notOnSale ? `${name}: ${product.notOnSale.toLowerCase()}` : `Order ${name} online in Lebanon for $${priceOf(product)}`, details(product), DELIVERY_TEXT]
      .filter(Boolean)
      .join('. ') + '.';
  return {
    title,
    description,
    openGraph: { type: 'website', title, description, url: storefront + path, images: cldUrl(product.img, 1200) },
    ...indexing(path),
  };
}

/** Product structured data (https://schema.org/Product), as text for a <script> tag. */
export function productSchema(product, soldOut) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: oneLine(product.title),
    description: details(product),
    image: product.img.map((url) => cldUrl(url, 1200)),
    // Always our own brand: these are Scento d'Italia perfumes, whatever scent the name refers to.
    brand: { '@type': 'Brand', name: "Scento d'Italia" },
    offers: {
      '@type': 'Offer',
      url: storefront + productPath(product._id),
      price: priceOf(product),
      priceCurrency: 'USD',
      availability: `https://schema.org/${soldOut ? 'OutOfStock' : 'InStock'}`,
      itemCondition: 'https://schema.org/NewCondition',
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: money(DELIVERY_FEE), currency: 'USD' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'LB' },
      },
    },
  };
  // A "</script>" typed in a description must not end the tag.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
