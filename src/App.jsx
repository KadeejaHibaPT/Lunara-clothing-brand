import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./componets/nav.jsx";
import Cart from "./componets/Cart.jsx";
import Home from "./pages/Home.jsx";
import About from "./componets/des.jsx";
import AllProducts from "./pages/Products.jsx";

function App() {
  const [cartItems, setCartItems] = useState(() => {
    // Initialize from localStorage if you want persistence
    const saved = localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : {};
  });

  // Save cart to localStorage on changes
  React.useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add or update product in cart
  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev[product._id];
      const qty = existing ? existing.qty + 1 : 1;
      return {
        ...prev,
        [product._id]: { ...product, qty },
      };
    });
  };

  // Remove from cart
  const handleRemove = (id) => {
    setCartItems((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  // Increase qty
  const handleIncrease = (id) => {
    setCartItems((prev) => ({
      ...prev,
      [id]: { ...prev[id], qty: prev[id].qty + 1 },
    }));
  };

  // Decrease qty
  const handleDecrease = (id) => {
    setCartItems((prev) => {
      if (prev[id].qty === 1) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return {
        ...prev,
        [id]: { ...prev[id], qty: prev[id].qty - 1 },
      };
    });
  };

  // Count total items in cart (for Nav)
  const totalCount = Object.values(cartItems).reduce((acc, item) => acc + item.qty, 0);

  return (
    <BrowserRouter>
      <Nav cartCount={totalCount} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              onRemove={handleRemove}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route
          path="/products"
          element={<AllProducts onAddToCart={handleAddToCart} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
