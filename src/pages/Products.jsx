import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useLocation } from "react-router-dom";

function AllProducts({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Get current URL location to read query parameters
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const categoryFromUrl = query.get("category") || "All";

  // Filter state initialized from URL category
  const [filter, setFilter] = useState(categoryFromUrl);

  // Fetch products once on mount
  useEffect(() => {
    fetch("/api/products")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then((data) => setProducts(data.products || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Update filter if the URL changes (e.g., user clicks a new category link)
  useEffect(() => {
    setFilter(categoryFromUrl);
  }, [categoryFromUrl]);

  // Handle add to cart with toast notification
  function handleAddToCart(product) {
    onAddToCart(product);
    toast.success(`${product.title} added to cart!`);
  }

  // Filter products based on filter state
  const filteredProducts =
    filter === "All"
      ? products
      : products.filter(
          (product) => product.category?.toLowerCase() === filter.toLowerCase()
        );

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading products...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Failed to load products: {error}
      </div>
    );

  if (products.length === 0)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        No products available.
      </div>
    );

  return (
    <div className="min-h-screen py-16 px-6 bg-gray-50">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
          All Products
        </h1>

        <div className="flex justify-center gap-4 mb-8">
          {["All", "Men", "Women", "Kids"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg border ${
                filter === cat
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              } transition-colors`}
            >
              {cat}
            </button>
          ))}

          <a href="/" className="btn btn-primary">
            Back
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-transform hover:-translate-y-1 group flex flex-col"
            >
              <div className="overflow-hidden">
                <img
                  src={
                    product.images?.[0]
                      ? `${
                          import.meta.env.VITE_API_BASE_URL ||
                          "http://localhost:5000"
                        }${product.images[0]}`
                      : "https://via.placeholder.com/400x300"
                  }
                  alt={product.title}
                  className="w-full aspect-square object-cover rounded-t-lg transform scale-110 group-hover:scale-100 transition-transform duration-500"
                />
              </div>

              <div className="p-4 text-center flex flex-col flex-grow">
                <h2 className="text-xl font-semibold text-gray-800">
                  {product.title}
                </h2>
                <p className="text-sm text-gray-600 mt-1 flex-grow">
                  {product.desc}
                </p>
                <p className="text-lg font-bold text-gray-900 mt-2">
                  ₹{product.price}
                </p>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AllProducts;
