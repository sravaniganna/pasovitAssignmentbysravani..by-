import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    size: "",
    minPrice: "",
    maxPrice: "",
  });

  const fetchProducts = async () => {
    const params = {
      page,
      limit: 8,
      ...filters,
    };
    Object.keys(params).forEach((k) => {
      if (!params[k]) delete params[k];
    });
    const res = await axios.get(`${API_BASE_URL}/products`, { params });
    setProducts(res.data.items);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleFilterChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const applyFilters = () => {
    setPage(1);
    fetchProducts();
  };

  return (
    <div>
      <h1>Clothing Catalog</h1>

      <section
        style={{
          padding: "0.75rem",
          border: "1px solid #ddd",
          borderRadius: "4px",
          marginBottom: "1rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "0.5rem",
        }}
      >
        <input
          name="search"
          placeholder="Search"
          value={filters.search}
          onChange={handleFilterChange}
        />
        <select name="category" value={filters.category} onChange={handleFilterChange}>
          <option value="">All Categories</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Kids">Kids</option>
        </select>
        <select name="size" value={filters.size} onChange={handleFilterChange}>
          <option value="">All Sizes</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
        </select>
        <input
          name="minPrice"
          type="number"
          placeholder="Min price"
          value={filters.minPrice}
          onChange={handleFilterChange}
        />
        <input
          name="maxPrice"
          type="number"
          placeholder="Max price"
          value={filters.maxPrice}
          onChange={handleFilterChange}
        />
        <button onClick={applyFilters}>Apply</button>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "1rem",
        }}
      >
        {products.map((p) => (
          <article
            key={p._id}
            style={{
              border: "1px solid #eee",
              borderRadius: "4px",
              padding: "0.5rem",
            }}
          >
            <img
              src={p.imageUrl}
              alt={p.name}
              style={{ width: "100%", height: "160px", objectFit: "cover" }}
            />
            <h3>{p.name}</h3>
            <p style={{ fontSize: "0.9rem", color: "#555" }}>
              {p.description.slice(0, 60)}...
            </p>
            <p>
              <strong>₹{p.price}</strong>
            </p>
            <Link to={`/product/${p._id}`}>View</Link>
          </article>
        ))}
      </section>

      <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem" }}>
        <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>
        <span>
          Page {page} of {totalPages || 1}
        </span>
        <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
          Next
        </button>
      </div>
    </div>
  );
};

export default HomePage;
