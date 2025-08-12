import React from "react";
// === Added import ===
import { useNavigate } from "react-router-dom";
import Products from "../pages/Products.jsx";

export default function Cart({ cartItems, onRemove, onIncrease, onDecrease }) {
  // === Added navigate hook ===
  const navigate = useNavigate();

  const items = Object.values(cartItems);
  const totalCount = items.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = items.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <>
    <aside
      aria-label="Shopping Cart"
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        height: "100vh",
        width: "320px",
        backgroundColor: "#fff",
        boxShadow: "-3px 0 10px rgba(0,0,0,0.2)",
        padding: "1rem",
        overflowY: "auto",
        zIndex: 1000,
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
        }}
      >
        <h2>Your Cart ({totalCount} item{totalCount !== 1 ? "s" : ""})</h2>
      </header>

      {/* === Added Back to Products button === */}
      <button
        onClick={() => navigate("/products")}
        style={{
          marginBottom: "1rem",
          padding: "0.5rem 1rem",
          backgroundColor: "#3182ce",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        ← Back to Products
      </button>

      {totalCount === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {items.map((item) => (
              <li
                key={item._id || item.id}
                style={{
                  borderBottom: "1px solid #ddd",
                  paddingBottom: "0.75rem",
                  marginBottom: "0.75rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ flex: 1, marginRight: "1rem" }}>
                  <strong>{item.title}</strong>
                  <div>₹{item.price.toFixed(2)}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <button onClick={() => onDecrease(item._id || item.id)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => onIncrease(item._id || item.id)}>+</button>
                  <button
                    onClick={() => onRemove(item._id || item.id)}
                    style={{ color: "red", background: "none", border: "none", cursor: "pointer" }}
                  >
                    🗑
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <footer
            style={{
              marginTop: "1rem",
              borderTop: "1px solid #ccc",
              paddingTop: "1rem",
              fontWeight: "bold",
              fontSize: "1.1rem",
              textAlign: "right",
            }}
          >
            Total: ₹{totalPrice.toFixed(2)}
          </footer>
        </>
      )}
    </aside>
    
    < Products />
    </>
  );
}
