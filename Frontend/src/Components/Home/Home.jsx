import React, { useContext } from "react";
import ProductCard from "../Product-Details/ProductCard";
import UserContext from "../../Context/UserContext";

const Home = () => {
  const { data } = useContext(UserContext);
  return (
    <>
      <div className="flex flex-wrap justify-center gap-5 bg-slate-500 py-10">
        {data.map((data) => (
          <ProductCard cardData={data}></ProductCard>
        ))}
      </div>
    </>
  );
};

export default Home;
