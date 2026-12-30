// The name of every product starts with the brand, before the perfume's own name (client's rule,
// 28 December 2026), however it was typed in the dashboard: "SCENTO d'ITALIA Rusace di Verona",
// two spaces, or without the brand at all.
export const BRAND = "Scento d'Italia";
const TYPED = /^\s*scento\s+d\s*['’‘`]\s*italia\b/i;

/** "SCENTO d'ITALIA  Rusace Amalfi " → "Rusace Amalfi" */
export const withoutBrand = (title) => String(title ?? '').replace(TYPED, '').replace(/\s+/g, ' ').trim();

/** "Rusace Amalfi" → "Scento d'Italia Rusace Amalfi" */
export const withBrand = (title) => {
  const name = withoutBrand(title);
  return name ? `${BRAND} ${name}` : String(title ?? '').trim();
};

/**
 * What a customer typed, as a pattern for the titles in the database: these can hold two
 * spaces in a row, and an iPhone types ’ where the title has '.
 */
export const titlePattern = (typed) =>
  String(typed)
    .trim()
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/['’‘`]/g, "['’‘`]")
    .replace(/\s+/g, '\\s+');
