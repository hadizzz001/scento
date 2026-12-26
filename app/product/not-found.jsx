// A deleted perfume or a wrong link: a real 404, so Google forgets the address.
export default function ProductNotFound() {
  return (
    <div className="container mt-40 mb-20 text-center">
      <h1 className="myGray mytitle2">This perfume is not available</h1>
      <a href="/shop" className="myGray underline">See all our perfumes</a>
    </div>
  );
}
