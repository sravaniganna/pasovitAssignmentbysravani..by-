import React, { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const { items, clearCartLocal } = useCart();
  const { token } = useAuth();
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!token) {
      alert("Please login to checkout");
      return;
    }
    try {
      setStatus("Placing order...");
      const res = await axios.post(
        `${API_BASE_URL}/orders`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      clearCartLocal();
      setStatus("Order placed successfully! Check your email for confirmation.");
      setTimeout(() => navigate("/orders"), 1000);
    } catch (err) {
      console.error(err);
      setStatus(err.response?.data?.message || "Checkout failed");
    }
  };

  const total = items.reduce(
    (sum, it) => sum + it.product.price * it.quantity,
    0
  );

  return (
    <div>
      <h1>Checkout</h1>
      {!items.length && <p>Your cart is empty.</p>}
      {items.length > 0 && (
        <>
          <ul>
            {items.map((it) => (
              <li key={it._id}>
                {it.product.name} - Size {it.size} x {it.quantity} = ₹
                {it.product.price * it.quantity}
              </li>
            ))}
          </ul>
          <p>
            <strong>Total: ₹{total}</strong>
          </p>
          <p>(Mock checkout - no real payments.)</p>
          <button onClick={handleCheckout}>Place Order</button>
        </>
      )}
      {status && <p style={{ marginTop: "1rem" }}>{status}</p>}
    </div>
  );
};

export default CheckoutPage;
