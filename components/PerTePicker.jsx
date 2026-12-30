"use client";
import { useMemo, useState } from "react";
import { BRAND, withoutBrand } from "../app/lib/brand";
import { comingSoon, PER_TE_FRAGRANCES, PER_TE_MINIMUM } from "../app/lib/perTeList";

// Searchable, scrollable list of Per Te fragrances. The customer taps a
// fragrance to add one bottle of it; the same fragrance can be added twice.
// Shows names only: PT codes are never sent to the browser.
export default function PerTePicker({ value = [], onChange, maxPieces, price }) {
  const [query, setQuery] = useState("");
  const chosen = Array.isArray(value) ? value : [];
  const atMax = Number.isFinite(maxPieces) && chosen.length >= maxPieces;

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PER_TE_FRAGRANCES;
    return PER_TE_FRAGRANCES.filter((f) => f.name.toLowerCase().includes(q));
  }, [query]);

  const add = (name) => {
    if (atMax) return;
    onChange([...chosen, name]);
  };
  const removeAt = (index) => onChange(chosen.filter((_, i) => i !== index));

  const missing = Math.max(0, PER_TE_MINIMUM - chosen.length);

  return (
    <div className="my-4 border border-gray-300 p-3" style={{ background: "#fff" }}>
      <p className="font-semibold myGray" style={{ marginBottom: 4 }}>
        Browse Per Te fragrances
      </p>
      <p className="text-sm myGray" style={{ marginBottom: 8 }}>
        Choose at least {PER_TE_MINIMUM} · 35 mL EDP · USD {price} each. Tap a fragrance to add it.
      </p>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search fragrances"
        aria-label="Search Per Te fragrances"
        className="w-full border border-gray-300 p-2 mb-2 myGray"
        style={{ fontSize: 16 }}
      />

      <ul
        role="listbox"
        aria-label="Per Te fragrances"
        style={{ maxHeight: 260, overflowY: "auto", border: "1px solid #e5e7eb", margin: 0, padding: 0, listStyle: "none" }}
      >
        {shown.length === 0 && (
          <li className="p-2 text-sm myGray">No fragrance matches “{query}”.</li>
        )}
        {shown.map((f) => {
          const count = chosen.filter((c) => c === f.name).length;
          const soon = comingSoon(f); // the new fragrances open by themselves on their release date
          const off = f.out || !!soon;
          const disabled = off || atMax;
          return (
            <li key={f.name}>
              <button
                type="button"
                role="option"
                aria-selected={count > 0}
                aria-disabled={disabled}
                disabled={disabled}
                onClick={() => add(f.name)}
                className="w-full text-left p-2 myGray"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 8,
                  borderBottom: "1px solid #f1f1f1",
                  background: count > 0 ? "#f6f1ea" : "transparent",
                  opacity: off ? 0.55 : 1,
                  cursor: disabled ? "not-allowed" : "pointer",
                }}
              >
                <span>
                  <small style={{ display: "block", opacity: 0.6, lineHeight: 1.2 }}>{BRAND}</small>
                  {withoutBrand(f.name)}
                </span>
                <span className="text-sm" style={{ whiteSpace: "nowrap" }}>
                  {f.out ? "Out of stock" : soon ? soon : count > 0 ? `× ${count}` : "+ Add"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-3">
        <p className="text-sm font-semibold myGray">
          Your selection ({chosen.length})
          {missing > 0 ? ` · choose ${missing} more` : ""}
        </p>
        {chosen.length > 0 && (
          <ul style={{ listStyle: "none", padding: 0, margin: "6px 0 0" }}>
            {chosen.map((name, i) => (
              <li key={`${name}-${i}`} className="text-sm myGray" style={{ display: "flex", justifyContent: "space-between", padding: "2px 0" }}>
                <span>{i + 1}. {name}</span>
                <button type="button" onClick={() => removeAt(i)} aria-label={`Remove ${name}`} style={{ padding: "0 6px" }}>
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
        {atMax && <p className="text-sm myGray mt-1">That is all the stock we have right now.</p>}
      </div>
    </div>
  );
}
