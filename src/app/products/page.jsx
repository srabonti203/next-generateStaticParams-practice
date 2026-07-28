"use client";

import ProductCard from "@/components/ProductCard";
import { useEffect, useState } from "react";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch("http://localhost:5000/products");
      const data = await res.json();
      return setProducts(data);
    };
    fetchProduct();
  }, []);

  return (
    <div className="flex flex-wrap gap-4 items-center justify-center m-8">
      {products.map((product) => (
        <ProductCard product={product} key={product.id}></ProductCard>
      ))}
    </div>
  );
};

export default ProductPage;
