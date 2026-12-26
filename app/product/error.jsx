"use client";
// The database did not answer: the menu stays, and the customer can try again.
export default function ProductError() {
  return (
    <div className="container mt-40 mb-20 text-center">
      <h1 className="myGray mytitle2">We could not load this perfume</h1>
      <button type="button" className="myGray underline" onClick={() => window.location.reload()}>Try again</button>
    </div>
  );
}
