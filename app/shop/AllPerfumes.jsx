// Every perfume of the shop, A to Z, as plain links in the page's HTML. Search
// engines find each perfume from here even without running JavaScript, and
// customers can open the list to jump straight to one.
export default function AllPerfumes({ perfumes }) {
  if (!perfumes?.length) return null;

  return (
    <section aria-label="All our perfumes" className="px-4 md:px-8 pb-14">
      <details className="group mx-auto max-w-[1200px] border-t border-[#1f1a17]/20 pt-5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] uppercase tracking-[1px] text-[#1f1a17] [&::-webkit-details-marker]:hidden">
          All our perfumes (A–Z)
          <svg
            viewBox="0 0 11 6"
            width={11}
            height={6}
            aria-hidden="true"
            className="shrink-0 fill-current transition-transform duration-200 group-open:rotate-180"
          >
            <path d="M5.4,4.4l4.5-4.2c0.2-0.3,0.7-0.3,0.9,0c0.3,0.3,0.3,0.7,0,1L5.9,5.8C5.6,6.1,5.2,6.1,5,5.8L0.2,1.1c-0.3-0.3-0.3-0.7,0-0.9C0.4,0,0.8,0,1.1,0.2L5.4,4.4z" />
          </svg>
        </summary>
        <ul className="mt-4 columns-2 gap-x-6 md:columns-4">
          {perfumes.map((p) => (
            <li key={p.id} className="break-inside-avoid py-1">
              <a href={`/product?id=${p.id}`} className="text-[13px] text-[#1f1a17] hover:underline">
                {p.title}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
