import React, { useState } from "react";

export default function AuthForm() {
  // true = Sign Up, false = Login
  const [isSignUp, setIsSignUp] = useState(true);

  // Form data state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Validation errors state
  const [errors, setErrors] = useState({});

  // Handle input changes
  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  // Validate Sign Up form
  function validateSignUp() {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      errs.email = "Email is invalid";
    if (!formData.password) errs.password = "Password is required";
    else if (formData.password.length < 6)
      errs.password = "Password must be at least 6 characters";
    return errs;
  }

  // Validate Login form
  function validateLogin() {
    const errs = {};
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      errs.email = "Email is invalid";
    if (!formData.password) errs.password = "Password is required";
    return errs;
  }

  // Handle form submit
  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = isSignUp ? validateSignUp() : validateLogin();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      if (isSignUp) {
        console.log("Sign Up submitted:", formData);
        alert("Sign Up successful!");
      } else {
        console.log("Login submitted:", formData);
        alert("Login successful!");
      }

      // Reset form fields
      setFormData({ name: "", email: "", password: "" });
    }
  }

  // Toggle forms and reset errors & form data
  function toggleForm() {
    setIsSignUp(!isSignUp);
    setErrors({});
    setFormData({ name: "", email: "", password: "" });
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-md">
      {/* Toggle Buttons */}
      <div className="flex justify-center mb-6 space-x-4">
        <button
          className={`px-4 py-2 font-semibold rounded ${
            isSignUp ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
          onClick={() => isSignUp || toggleForm()}
          disabled={isSignUp}
        >
          Sign Up
        </button>
        <button
          className={`px-4 py-2 font-semibold rounded ${
            !isSignUp ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
          onClick={() => !isSignUp || toggleForm()}
          disabled={!isSignUp}
        >
          Login
        </button>
      </div>

      <h2 className="text-2xl font-bold mb-6 text-center">
        {isSignUp ? "Sign Up" : "Login"}
      </h2>

      <form onSubmit={handleSubmit} noValidate>
        {/* Name only for Sign Up */}
        {isSignUp && (
          <div className="mb-4">
            <label htmlFor="name" className="block mb-1 font-semibold">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>
        )}

        <div className="mb-4">
          <label htmlFor="email" className="block mb-1 font-semibold">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="password" className="block mb-1 font-semibold">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${
              errors.password ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
        >
          {isSignUp ? "Sign Up" : "Login"}
        </button>
      </form>
    </div>
  );
}
