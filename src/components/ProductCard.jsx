import Link from "next/link";
import React from "react";

const ProductCard = ({ product }) => {
  console.log(product);
  return (
    <div className="w-80 h-96 bg-green-800 shadow-sm flex flex-col items-center justify-center rounded-md">
      <div>{product.name}</div>
      <Link
        href={`/products/${product.id}`}
        className="btn btn-soft btn-success"
      >
        See detail
      </Link>
    </div>
  );
};

export default ProductCard;
