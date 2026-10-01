"use client";
import { useState, useEffect, useRef } from "react";
import { useSearchParams } from 'next/navigation'
import Pagination from "../../components/Pagination";
import { cldUrl, cldSrcSet } from "../lib/cloudinary";


const Body = () => {
  const searchParams = useSearchParams()
  const [allTemp, setTemp] = useState([]);
  const [page, setPage] = useState(() => Math.max(parseInt(searchParams.get('page')) || 1, 1));
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const gridRef = useRef(null);

  // Search query parameters from URL
  const search = searchParams.get('q');
  const search2 = searchParams.get('cat');








  useEffect(() => {
    const params = new URLSearchParams();
    params.append('page', page);
    params.append('limit', 10); // or any number you want

    if (search) params.append('q', search);
    if (search2) params.append('cat', search2);

    // keep the page in the URL so reloads and the back button return to it
    const urlParams = new URLSearchParams(window.location.search);
    if ((urlParams.get('page') || '1') !== String(page)) {
      if (page > 1) urlParams.set('page', page);
      else urlParams.delete('page');
      const query = urlParams.toString();
      window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname);
    }

    // ignore responses that arrive after a newer page was requested
    let ignore = false;
    setLoading(true);
    fetch(`/api/productsz1?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        if (ignore) return;
        if (data.totalPages && page > data.totalPages) return setPage(data.totalPages);
        setTemp(data.products || []);
        setTotalPages(data.totalPages || 1);
      })
      .catch(error => console.error("Error fetching products:", error))
      .finally(() => { if (!ignore) setLoading(false); });

    return () => { ignore = true; };
  }, [search, search2, page]);


  const changePage = (p) => {
    setPage(p);
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };






  return (


    <>

      <div className="br_min-h-screen br_relative mt-20">

        <header className="br_text-white  br_p-3 br_pt-11 md:br_py-20 br_flex md:br_justify-center">
          <div className="br_text-left md:br_max-w-[600px] lg:br_max-w-[800px] md:br_text-center br_flex br_flex-col br_gap-2  md:br_gap-4 md:br_items-center">
            <h1 className="myGray mytitle2">
              Are you looking for one of these?
            </h1>
          </div>
        </header>
        <div className="br_flex">






          <div className="br_flex-1">





            <div className="br_@container">
              <div
                ref={gridRef}
                aria-busy={loading}
                className="br_group/tile-grid br_grid br_grid-flow-dense br_gap-1 br_py-1 br_grid-cols-2 sm:br_grid-cols-[repeat(auto-fill,minmax(250px,1fr))] sm:br_px-1 lg:br_grid-cols-[repeat(auto-fill,minmax(285px,1fr))] supports-[container-type]:sm:br_grid-cols-2 supports-[container-type]:sm:@[640px]:br_grid-cols-[repeat(auto-fill,minmax(250px,1fr))] supports-[container-type]:lg:@[1024px]:br_grid-cols-[repeat(auto-fill,minmax(285px,1fr))] scroll-mt-[190px] md:scroll-mt-[140px] transition-opacity duration-200"
                style={{ opacity: loading && allTemp.length ? 0.5 : 1 }}
              >








{allTemp && allTemp.length > 0 ? (
  allTemp.map((item, index) => {
    const shortDesc =
      item.description && item.description.length > 10
        ? item.description.replace(/<[^>]+>/g, "").substring(0, 40) + "..."
        : item.description?.replace(/<[^>]+>/g, "") || "";

    return (
      <a className="mb-5" key={item._id} href={`/product?id=${item._id}`}>
        <div className="myTable">
          {/* 1st Row - Square Image */}
          <div className="w-full aspect-square overflow-hidden relative ">
            <img
              src={cldUrl(item.img?.[0], 600)}
              srcSet={cldSrcSet(item.img?.[0], [300, 450, 600, 800])}
              sizes="(min-width: 768px) 370px, 50vw"
              alt={item.title}
              loading={index < 4 ? "eager" : "lazy"}
              decoding="async"
              className="w-full h-full object-cover"
            />
            {(
              (item.type === "single" && parseInt(item.stock) === 0) ||
              (item.type === "collection" &&
                item.color?.every(color =>
                  color.sizes?.every(size => parseInt(size.qty) === 0)
                ))
            ) && (
              <div className="absolute inset-0 bg-gray-600 bg-opacity-70 text-white flex items-center justify-center text-lg font-bold z-10 rounded">
                Out of Stock
              </div>
            )}
          </div>

          {/* 2nd Row - Title */}
          <div className="myProduct1 px-2">{item.title}</div>

          {/* 3rd Row - Description & Category */}
          <div className="myRow px-2">
            <p className="myP1 [overflow-wrap:anywhere]">{shortDesc}</p>
            <p className="myP1">{item.category}</p>
          </div>

          {/* 4th Row - Discount & Price */}
          <div className="px-2 flex justify-between items-center">
            <span className="line-through text-gray-500 myP2">
              ${parseFloat(item.price).toFixed(2)}
            </span>
            <span className="myP2">
              {item.type === "single" || (item.type === "collection" && !item.color)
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
                : `$${item.discount}`}
            </span>
          </div>
        </div>
      </a>
    );
  })
) : (
  <div className="home___error-container">
    <h2 className="text-black text-xl dont-bold">...</h2>
  </div>
)}















              </div>

              <Pagination page={page} totalPages={totalPages} onChange={changePage} />

            </div>
          </div>
        </div>
      </div>


      <div>

      </div>








    </>








  )
}

export default Body