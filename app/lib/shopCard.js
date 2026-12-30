// One tile of the Shop and of the search: only what the tile shows. The server makes the first page's tiles
// for the HTML and the browser makes the other pages' tiles with this same
// function, so both look the same, and the page carries no stock counts.
export function toCard(item) {
  const shortDesc =
    item.description && item.description.length > 10
      ? item.description.replace(/<[^>]+>/g, "").substring(0, 40) + "..."
      : item.description?.replace(/<[^>]+>/g, "") || "";

  // Written over the picture: "Out of Stock", "Coming Soon", or nothing.
  const noneLeft =
    (item.type === "single" && parseInt(item.stock) === 0) ||
    (item.type === "collection" &&
      item.color?.every(color =>
        color.sizes?.every(size => parseInt(size.qty) === 0)
      ));
  const soldOut = item.notOnSale || (noneLeft ? "Out of Stock" : "");

  const priceText =
    item.type === "single" || (item.type === "collection" && !item.color)
      ? `$${item.discount}`
      : item.color?.length
      ? (() => {
          const prices = item.color
            .flatMap(c => c.sizes || [])
            .map(s => s.price);
          if (prices.length === 0) return "N/A";
          const minPrice = Math.min(...prices);
          const maxPrice = Math.max(...prices);
          return minPrice === maxPrice
            ? `$${minPrice.toFixed(2)}`
            : `$${minPrice.toFixed(2)} - $${maxPrice.toFixed(2)}`;
        })()
      : `$${item.discount}`;

  return {
    _id: String(item._id),
    title: item.title,
    img: item.img?.[0],
    shortDesc,
    category: item.category,
    price: `$${parseFloat(item.price).toFixed(2)}`,
    priceText,
    soldOut,
  };
}

// Netlify remakes the Shop and Home pages at most every 5 minutes (revalidate =
// 300). While the copy in the page is that fresh, the browser shows it as it is;
// an older copy is downloaded again, as before.
export const FRESH_MS = 5 * 60 * 1000;
export const isFresh = (copy) =>
  Boolean(copy?.products?.length) && Math.abs(Date.now() - copy.at) < FRESH_MS;
