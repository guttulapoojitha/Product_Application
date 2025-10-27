import React, { useState, useEffect, useContext } from "react";
import { productsData } from "../data/productsData";
import ProductCard from "../components/ProductCard";
import FilterBar from "../components/FilterBar";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Products() {
  const { logout } = useContext(AuthContext);
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem("products")) || productsData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState({ status: "", category: "", brand: "", min: "", max: "" });
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  const handleSearch = e => setSearch(e.target.value);

  const filtered = products
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => !filter.status || p.status === filter.status)
    .filter(p => !filter.category || p.category === filter.category)
    .filter(p => !filter.brand || p.brand === filter.brand)
    .filter(p => (!filter.min || p.price >= filter.min) && (!filter.max || p.price <= filter.max))
    .sort((a, b) => sort === "high" ? b.rating - a.rating : sort === "low" ? a.rating - b.rating : 0);

  const perPage = 20;
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  useEffect(() => localStorage.setItem("products", JSON.stringify(products)), [products]);

  return (
    <div className="products-page">
      <header>
        <h2>Products</h2>
        <div>
          <Link to="/add-product" className="btn">+ Add Product</Link>
          <button className="btn logout" onClick={logout}>Logout</button>
        </div>
      </header>

      <input className="search" placeholder="Search products..." value={search} onChange={handleSearch} />
      <FilterBar setFilter={setFilter} setSort={setSort} />

      <div className="products-grid">
        {paginated.map(p => <ProductCard key={p.sku} product={p} />)}
      </div>

      <div className="pagination">
        {page > 1 && <button onClick={() => setPage(p => p - 1)}>Prev</button>}
        {filtered.length > page * perPage && <button onClick={() => setPage(p => p + 1)}>Next</button>}
      </div>
    </div>
  );
}
