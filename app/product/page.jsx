import { cache, Suspense } from "react";
import { notFound } from "next/navigation";
import ProductBody from "./ProductBody";
import { productById } from "../lib/catalogue";
import { productMetadata, productSchema } from "../lib/productSeo";

// Made on the server at each visit, so the HTML already has the perfume's name, price
// and availability: Google and link previews read them without running JavaScript.
// No loading.tsx here or above: the perfume would then arrive hidden, after the page.
// The <Suspense> below the reading of the perfume is safe (see SiteShell.tsx).
const getProduct = cache(productById); // the title and the page share one database read

export async function generateMetadata({ searchParams }) {
  const found = await getProduct(searchParams.id);
  return found ? productMetadata(found.product) : {};
}

export default async function ProductPage({ searchParams }) {
  const found = await getProduct(searchParams.id);
  if (!found) notFound();
  const { product, soldOut } = found;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: productSchema(product, soldOut) }} />
      <Suspense>
        <ProductBody product={product} soldOut={soldOut} />
      </Suspense>
    </>
  );
}
