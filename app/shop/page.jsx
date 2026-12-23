import ShopBody from "./ShopBody";
import AllPerfumes from "./AllPerfumes";
import { shopFirstPage, shopCategories, perfumeIndex } from "../lib/catalogue";
import { toCard } from "../lib/shopCard";

// Made on the server, so the HTML already has the first page of perfumes and a link
// to every perfume: search engines read them without running JavaScript. Netlify
// keeps this copy and remakes it at most every 5 minutes, so a visit doesn't run a
// function each time.
export const revalidate = 300;

export default async function ShopPage() {
  const [first, categories, perfumes] = await Promise.all([
    shopFirstPage(),
    shopCategories(),
    perfumeIndex(),
  ]);

  const initial = first && {
    products: first.products.map(toCard),
    totalPages: first.totalPages,
    categories: categories || [],
    at: Date.now(),
  };

  return (
    <>
      <ShopBody initial={initial} />
      <AllPerfumes perfumes={perfumes} />
    </>
  );
}
