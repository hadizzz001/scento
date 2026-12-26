import React from "react";
import { DELIVERY_FEE } from "../app/lib/money";

// The slide animation is plain CSS (.offer-ticker in globals.css), so this bar
// doesn't load the Swiper library on every page.
export default function OfferHeadline() {
  return (
    <div
      style={{
        backgroundColor: "#1f1a17",
        color: "white",
        fontSize: "14px",
        padding: "5px 0",
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 99999999,
      }}
    >
      <div className="offer-ticker">
        <div className="offer-ticker__track">
          <div>Worldwide shipping!</div>
          <div>Delivery charge is ${DELIVERY_FEE} on all orders</div>
          <div aria-hidden="true">Worldwide shipping!</div>
        </div>
      </div>
    </div>
  );
}
