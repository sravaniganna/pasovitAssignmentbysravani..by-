import React from "react";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const { items, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  const total = items.reduce(
    (sum, it) => sum + it.product.price * it.quantity,
    0
  );

  return (
    <div>
      <h1>Your Cart</h1>
      {!items.length && <p>Your cart is empty.</p>}
      {items.map((item) => (
        <div
          key={item._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderBottom: "1px solid #eee",
            padding: "0.5rem 0",
          }}
        >
          <div>
            <div style={{ fontWeight: 600 }}>{item.product.name}</div>
            <div>Size: {item.size}</div>
            <div>Price: ₹{item.product.price}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) =>
                updateQuantity(item._id, Number(e.target.value) || 1)
              }
              style={{ width: "60px" }}
            />
            <button onClick={() => removeItem(item._id)}>Remove</button>
          </div>
        </div>
      ))}
      {items.length > 0 && (
        <>
          <p style={{ marginTop: "1rem" }}>
            <strong>Total: ₹{total}</strong>
          </p>
          <button onClick={() => navigate("/checkout")}>Go to Checkout</button>
        </>
      )}
    </div>
  );
};

export default CartPage;
