import React from "react";

const ProductDetailPage = async ({ params }) => {
  const { productId } = await params;
  const productData = await fetch(
    `http://localhost:5000/products/${productId}`,
  );
  const product = await productData.json();

  return (
    <div className="flex flex-col items-center justify-center">
      <div>Product Details: {productId}</div>
      <div>Tittle: {product.name}</div>
      <div>Product category: {product.category}</div>
    </div>
  );
};

export default ProductDetailPage;
