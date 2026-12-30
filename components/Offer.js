import React from "react";
import { DELIVERY_TEXT } from "../app/lib/money";
import { isPreview } from "../app/seo-launch-policy.mjs";

// The announcement at the top of every page: the client's text of 29 December 2026.
export default function OfferHeadline() {
  return (
    <>
      <div
        style={{
          backgroundColor: "#1f1a17",
          color: "white",
          fontSize: "clamp(10px, 3vw, 14px)", // one line, also on the smallest phones
          lineHeight: "21px",
          whiteSpace: "nowrap",
          textAlign: "center",
          padding: "5px 0",
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 99999999,
        }}
      >
        35 mL perfumes from $5 | {DELIVERY_TEXT}.
      </div>
      {isPreview() && (
        <div
          role="note"
          style={{
            backgroundColor: "#b91c1c",
            color: "white",
            fontSize: "12px",
            lineHeight: "16px",
            textAlign: "center",
            padding: "4px 8px",
            position: "fixed",
            bottom: 0,
            width: "100%",
            zIndex: 99999999,
            pointerEvents: "none",
          }}
        >
          PREVIEW with the prices and the list of 1 January 2027. Orders here are only tests: nothing is saved and the stock does not change.
        </div>
      )}
    </>
  );
}
