import React from "react";

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <h4>{product.name}</h4>
      <p>${product.price}</p>
      <p>{product.category} • {product.brand}</p>
      <p>Status: {product.status}</p>
      <p>Rating: ⭐{product.rating}</p>
    </div>
  );
}
