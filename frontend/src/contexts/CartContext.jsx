import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { token } = useAuth();
  const [items, setItems] = useState([]);

  // Load cart from backend when logged-in
  useEffect(() => {
    const fetchCart = async () => {
      if (!token) {
        setItems([]);
        return;
      }
      try {
        const res = await axios.get(`${API_BASE_URL}/cart`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setItems(res.data.items || []);
      } catch (err) {
        console.error("Fetch cart error", err);
      }
    };
    fetchCart();
  }, [token]);

  const addToCart = async (productId, size, quantity = 1) => {
    if (!token) {
      alert("Login to save cart to your account. For now this demo requires login to use cart.");
      return;
    }
    const res = await axios.post(
      `${API_BASE_URL}/cart`,
      { productId, size, quantity },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setItems(res.data.items || []);
  };

  const updateQuantity = async (itemId, quantity) => {
    const res = await axios.put(
      `${API_BASE_URL}/cart/${itemId}`,
      { quantity },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setItems(res.data.items || []);
  };

  const removeItem = async (itemId) => {
    const res = await axios.delete(`${API_BASE_URL}/cart/${itemId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setItems(res.data.items || []);
  };

  const clearCartLocal = () => setItems([]);

  const value = { items, addToCart, updateQuantity, removeItem, clearCartLocal };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
