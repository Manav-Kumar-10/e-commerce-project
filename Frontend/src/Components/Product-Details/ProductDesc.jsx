import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import UserContext from "../../Context/UserContext";

const ProductDesc = () => {
  const { data } = useContext(UserContext);
  const { id } = useParams();
  const product = data.find((item) => item.id === Number(id));
  if (!product) {
    return <div className="text-center mt-10">Product not found</div>;
  }

  return (
    <div className="flex flex-col items-center py-18 bg-slate-500 min-h-screen">
      <div className="max-w-4xl w-full bg-slate-600 rounded-2xl overflow-hidden flex shadow-lg">
        {/* Left Side: Image */}
        <div className="w-1/2">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Side: Details */}
        <div className="w-1/2 p-8 flex flex-col gap-5 text-slate-200">
          <h1 className="text-4xl font-bold text-slate-950">{product.name}</h1>
          <h2 className="text-2xl font-bold text-slate-950">
            ${product.price}
          </h2>
          <p className="text-slate-950">
            {product.description ||
              "No description available for this product."}
          </p>

          <button className="bg-slate-900 py-3 rounded-lg font-bold hover:bg-slate-950 transition">
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDesc;
