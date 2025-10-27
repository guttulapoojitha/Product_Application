import React, { useState } from "react";

export default function FilterBar({ setFilter, setSort }) {
  const [temp, setTemp] = useState({ status: "", category: "", brand: "", min: "", max: "" });

  const handleApply = () => setFilter(temp);

  return (
    <div className="filter-bar">
      <select onChange={e => setTemp({ ...temp, status: e.target.value })}>
        <option value="">All Status</option>
        <option>Available</option>
        <option>Out of Stock</option>
        <option>Coming Soon</option>
      </select>
      <input placeholder="Category" onChange={e => setTemp({ ...temp, category: e.target.value })} />
      <input placeholder="Brand" onChange={e => setTemp({ ...temp, brand: e.target.value })} />
      <input type="number" placeholder="Min $" onChange={e => setTemp({ ...temp, min: e.target.value })} />
      <input type="number" placeholder="Max $" onChange={e => setTemp({ ...temp, max: e.target.value })} />
      <select onChange={e => setSort(e.target.value)}>
        <option value="">Sort by Rating</option>
        <option value="high">High → Low</option>
        <option value="low">Low → High</option>
      </select>
      <button onClick={handleApply}>Apply</button>
    </div>
  );
}
