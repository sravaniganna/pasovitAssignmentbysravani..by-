import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import { useAuth } from "../contexts/AuthContext";

const OrdersPage = () => {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) return;
      const res = await axios.get(`${API_BASE_URL}/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data || []);
    };
    fetchOrders();
  }, [token]);

  if (!token) return <p>Please login to view your orders.</p>;

  return (
    <div>
      <h1>My Orders</h1>
      {!orders.length && <p>No orders yet.</p>}
      {orders.map((order) => (
        <div
          key={order._id}
          style={{ border: "1px solid #eee", marginBottom: "1rem", padding: "0.5rem" }}
        >
          <div>
            <strong>Order ID:</strong> {order._id}
          </div>
          <div>
            <strong>Date:</strong>{" "}
            {order.createdAt ? new Date(order.createdAt).toLocaleString() : ""}
          </div>
          <ul>
            {order.items.map((it, idx) => (
              <li key={idx}>
                {it.name} - Size {it.size} x {it.quantity} = ₹
                {it.price * it.quantity}
              </li>
            ))}
          </ul>
          <div>
            <strong>Total:</strong> ₹{order.totalPrice}
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrdersPage;
