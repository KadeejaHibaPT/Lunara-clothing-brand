import './nav.css';
import React, { useState } from "react";   
import { useNavigate } from 'react-router-dom';
import { FaShoppingCart } from "react-icons/fa";
import SignUp from '../componets/SignUp.jsx';
function Nav() {
    const [count, setCount] = useState(0);
    const navigate = useNavigate();
    const [showSignUp, setShowSignUp] = useState(false);
    return (
        <>
        <div className="navbar flex justify-between items-center bg-base-100 shadow-lg rounded-lg p-4 mb-4  py-2">
      <ul className="flex items-center gap-x-6">
        <h1 className="text-3xl font-bold text-primary">Lunara</h1>
        <li className="nav-item dropdown active">
          <a
            className="nav-link dropdown-toggle"
            href="/"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            HOME
          </a>
      <ul className="dropdown-menu">
        <li><a className="dropdown-item" href="/">ABOUT</a></li>
        <li><a className="dropdown-item" href="#">HELP</a></li>
        
      </ul>
    </li>

    <li className="nav-item dropdown">
      <a
        className="nav-link dropdown-toggle"
        href="#"
        role="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        SHOP
      </a>
      <ul className="dropdown-menu">
        <li><a className="dropdown-item" href="/products">TRENDING</a></li>
        <li><a className="dropdown-item" href="/products">POPULAR</a></li>
        <li><a className="dropdown-item" href="/products">MOST BROUGHT</a></li>
        <li><a className="dropdown-item" href="/products">NEW ARRIVALS</a></li>
        {/* <li><a className="dropdown-item" href="#">SALE</a></li>
        <li><a className="dropdown-item" href="#">DISCOUNT</a></li>
        <li><a className="dropdown-item" href="#">OFFERS</a></li>
        <li><a className="dropdown-item" href="#">CLEARANCE</a></li>
        <li><a className="dropdown-item" href="#">GIFT CARDS</a></li>
        <li><a className="dropdown-item" href="#">GIFT VOUCHERS</a></li>
        <li><a className="dropdown-item" href="#">GIFT IDEAS</a></li>
        <li><a className="dropdown-item" href="#">GIFT SETS</a></li>
        <li><a className="dropdown-item" href="#">COMBO OFFER</a></li> */}
      </ul>
    </li>

    <li className="nav-item dropdown">
      <a
        className="nav-link dropdown-toggle"
        href="#"
        role="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        PAGES
      </a>
      <ul className="dropdown-menu">
        <li><a className="dropdown-item" href="/products?category=Women">FOR WOMEN</a></li>
        <li><a className="dropdown-item" href="/products?category=Men">FOR MEN</a></li>
        <li><a className="dropdown-item" href="/products?category=Kids">FOR KIDS</a></li>
        {/* <li><a className="dropdown-item" href="#">FOR NIGHTYS</a></li>
        <li><a className="dropdown-item" href="#">FOR FASHION</a></li>
        <li><a className="dropdown-item" href="#">FOR SPORTS</a></li>
        <li><a className="dropdown-item" href="#">FOR BEAUTY</a></li> */}
      </ul>
    </li>

    <li>BLOG</li>
    <li>CONTACT</li>
    <li>SERVICES</li>
  </ul>
  <div className="flex items-center gap-x-4">
    

<button className="btn btn-primary" onClick={() => navigate("/cart")}>
  <FaShoppingCart style={{ marginRight: "8px" }} />
  
</button>
<button className="btn btn-secondary" onClick={()=> setShowSignUp(true)}>Sign Up</button>  
    </div>
</div>
{/* Modal overlay for SignUp form */}
      {showSignUp && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setShowSignUp(false)} // close when clicking outside the modal
        >
          <div
            className="bg-white rounded p-6 w-full max-w-md relative"
            onClick={(e) => e.stopPropagation()} // prevent modal close when clicking inside
          >
            <button
              onClick={() => setShowSignUp(false)}
              className="text-gray-600 absolute top-2 right-3 text-2xl font-bold"
              aria-label="Close"
            >
              &times;
            </button>
            <SignUp />
          </div>
        </div>
      )}


        </>
    );
}
export default Nav;