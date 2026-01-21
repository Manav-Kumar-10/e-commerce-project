import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ cardData }) => {
  return (
    <Link to={`product/${cardData.id}`}>
      <div className="w-60 border-slate-800 border-4 rounded-2xl overflow-hidden bg-slate-400 hover:scale-105 transition-transform rm duration-200 cursor-pointer">
        <img
          className="h-48 w-full object-cover rounded-tl-xl rounded-tr-xl"
          src={cardData.imageUrl}
          alt="somePic"
        />
        <div className="flex flex-col gap-3">
          <div className="flex justify-between font-bold text-slate-900 tracking-wide">
            <div className="pl-3 line-clamp-2 text-sm leading-tight">
              {cardData.name}
            </div>
            <div className="pr-4">${cardData.price}</div>
          </div>
          <div className="flex gap-3 pb-2 px-2 h-12 text-xl text-slate-200 font-medium">
            <button className=" bg-slate-900 w-3/4 rounded-lg  bg-slate-950 transition">
              BUY
            </button>
            <button className=" bg-slate-900 w-1/4 rounded-lg  bg-slate-950 transition">
              +
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
