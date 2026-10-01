"use client";

const Chevron = ({ direction }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={direction === "left" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"} />
  </svg>
);

// Sizes are in px: the site's root font-size is 14px, so rem sizes would not make round circles.
// ring (box-shadow) instead of outline: globals.css forces `button:focus { outline: none }`
const circle =
  "flex items-center justify-center h-[30px] min-w-[30px] sm:h-[40px] sm:min-w-[40px] px-1 rounded-full transition-colors duration-200 focus-visible:ring-1 focus-visible:ring-[#1f1a17] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ebe5d7]";
const idle = "text-[#1f1a17]/[.55] hover:text-[#1f1a17] hover:bg-[#1f1a17]/[.06]";
const arrow = `${circle} shrink-0 text-[#1f1a17] hover:bg-[#1f1a17]/[.06] disabled:opacity-25 disabled:cursor-default disabled:hover:bg-transparent`;

// Lists every page number; the current one is filled. Hidden when there is a single page.
export default function Pagination({ page, totalPages, onChange }) {
  if (!page || !totalPages || totalPages < 2) return null;

  const go = (p) => {
    if (p >= 1 && p <= totalPages && p !== page) onChange(p);
  };

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center sm:gap-3 px-2 mt-10 mb-14">
      <button
        type="button"
        onClick={() => go(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className={arrow}
      >
        <Chevron direction="left" />
      </button>

      <ul className="flex flex-wrap items-center justify-center sm:gap-1 m-0 p-0 list-none">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <li key={p}>
            <button
              type="button"
              onClick={() => go(p)}
              aria-label={`Page ${p}`}
              aria-current={p === page ? "page" : undefined}
              // pt nudges the typewriter digits down to the optical center of the circle
              className={`${circle} pt-[4px] text-[12px] sm:text-[13px] tracking-[1px] ${
                p === page ? "bg-[#1f1a17] text-white cursor-default" : idle
              }`}
            >
              {p}
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => go(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className={arrow}
      >
        <Chevron direction="right" />
      </button>
    </nav>
  );
}
