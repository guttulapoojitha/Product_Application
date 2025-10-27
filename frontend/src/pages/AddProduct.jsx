import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { productsData } from "../data/productsData";

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "", price: "", status: "", category: "",
    brand: "", quantity: "", color: "", sku: "", rating: 4
  });
  const navigate = useNavigate();
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem("products")) || productsData);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (products.some(p => p.sku === form.sku)) {
      alert("SKU must be unique");
      return;
    }
    const newProduct = { ...form, id: products.length + 1, price: +form.price, quantity: +form.quantity };
    const updated = [...products, newProduct];
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
    navigate("/products");
  };

  return (
    <div className="add-product">
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Product Name" onChange={handleChange} required />
        <input name="price" type="number" placeholder="Price" onChange={handleChange} required />
        <select name="status" onChange={handleChange} required>
          <option value="">Select Status</option>
          <option>Available</option>
          <option>Out of Stock</option>
          <option>Coming Soon</option>
        </select>
        <input name="category" placeholder="Category" onChange={handleChange} required />
        <input name="brand" placeholder="Brand" onChange={handleChange} required />
        <input name="quantity" type="number" placeholder="Quantity" onChange={handleChange} required />
        <input name="color" placeholder="Color" onChange={handleChange} />
        <input name="sku" placeholder="SKU (unique)" onChange={handleChange} required />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}
