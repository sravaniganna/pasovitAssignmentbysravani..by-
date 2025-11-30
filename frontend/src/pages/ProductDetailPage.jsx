import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import { useParams } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(`${API_BASE_URL}/products/${id}`);
      setProduct(res.data);
    };
    fetchProduct();
  }, [id]);

  const handleAdd = () => {
    if (!size) {
      alert("Please select a size");
      return;
    }
    addToCart(product._id, size, Number(quantity));
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
      <img
        src={product.imageUrl}
        alt={product.name}
        style={{ width: "100%", objectFit: "cover" }}
      />
      <div>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <p>
          <strong>₹{product.price}</strong>
        </p>
        <p>Category: {product.category}</p>
        <div style={{ margin: "0.5rem 0" }}>
          <label>
            Size:{" "}
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">Select size</option>
              {product.sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div style={{ margin: "0.5rem 0" }}>
          <label>
            Quantity:{" "}
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              style={{ width: "60px" }}
            />
          </label>
        </div>
        <button onClick={handleAdd}>Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductDetailPage;
