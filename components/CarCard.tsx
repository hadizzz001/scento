"use client";

import { TempProps } from "../types";
import { cldUrl, cldSrcSet } from "../app/lib/cloudinary";

interface CarCardProps {
  temp: TempProps;
}

const CarCard = ({ temp }: CarCardProps) => {
  const { _id, title, price, discount, img, category, description, notOnSale } = temp;

const shortDesc = description
  ? description.replace(/<[^>]*>/g, "").substring(0, 15) + "..."
  : "";


  return (
  <a href={`/product?id=${_id}`} >
    <div
      className="myTable"
    >
      {/* 1st Row - Image */}
      <div className="w-full h-[200px] overflow-hidden relative">
        <img
          src={cldUrl(img, 450)}
          srcSet={cldSrcSet(img, [300, 450, 600])}
          sizes="(min-width: 768px) 280px, 50vw"
          alt={title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
        {notOnSale && (
          <div className="absolute inset-0 bg-gray-600 bg-opacity-70 text-white flex items-center justify-center text-lg font-bold z-10">
            {notOnSale}
          </div>
        )}
      </div>

      {/* 2nd Row - Title (left aligned) */}
      <div className="myProduct1   px-2  ">{title}</div>

      {/* 3rd Row - Description & Category (left aligned) */}
      <div className="myRow px-2  ">
        <p className="myP1 ">{shortDesc}</p>
        <p className="myP1  ">{category}</p>
      </div>

      {/* 4th Row - Discount & Price (flex) */}
      <div className=" px-2   flex justify-between items-center">
        <span className="line-through text-gray-500 myP2">${price}</span>
        <span className="  myP2">USD ${discount}</span>
      </div>
    </div>
    </a>
  );
};

export default CarCard;
