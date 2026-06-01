import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Snacks from "./Snacks";
import Beverages from "./Beverages";
import Home from "./Home";
import Cart from "./Cart";
import About from "./About";
import Order from "./Order";

import RegForm from "./RegForm";
import LoginForm from "./LoginForm";
// import SearchBar from "./SearchBar";
import SearchResult from "./SearchResult";
import AuthForm from "./Authform";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // ✅ LOGOUT FUNCTION ADDED
  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    
    if (confirmLogout) {
      localStorage.removeItem("user");
      alert("Logged out successfully!");
      window.location.href = "/login";
    }
  };

  return (
    <BrowserRouter>
      {/* ✅ Search bar */}
      <div
        className="searchbar-container"
        style={{
          padding: "10px",
          textAlign: "center",
          background: "#f8f9fa",
        }}
      >
        {/* <SearchBar /> */}
      </div>

      {/* ✅ Navbar */}
      <nav className="navbar d-flex justify-content-between align-items-center px-3 bg-light">

        <div className="navbar-logo">
          <img src="/foody.png" alt="Logo" />
        </div>

        <div className="nav-links d-flex gap-3">
          <Link className="text-dark fw-bold text-decoration-none" to="/">
            🏠Home
          </Link>
          <Link className="text-dark fw-bold text-decoration-none" to="/veg">
            🍱Veg
          </Link>
          <Link className="text-dark fw-bold text-decoration-none" to="/nonveg">
            🍗Non-Veg
          </Link>
          <Link className="text-dark fw-bold text-decoration-none" to="/snacks">
            🍟Snacks
          </Link>
          <Link
            className="text-dark fw-bold text-decoration-none"
            to="/beverages"
          >
            🍸Beverages
          </Link>
          <Link className="text-dark fw-bold text-decoration-none" to="/about">
            🍽️About Us
          </Link>
          <Link className="text-dark fw-bold text-decoration-none" to="/order">
            🛍️Order
          </Link>
          <Link className="text-dark fw-bold text-decoration-none" to="/cart">
            🛒Cart ({cartCount})
          </Link>
          <Link className="text-dark fw-bold text-decoration-none" to="/login">
            👤Login
          </Link>

          <button
            onClick={handleLogout}
            className="btn btn-danger fw-bold"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* ✅ Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<Nonveg />} />
        <Route path="/snacks" element={<Snacks />} />
        <Route path="/beverages" element={<Beverages />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
        <Route path="/order" element={<Order />} />

        {/* Auth */}
        <Route path="/login" element={<AuthForm />} />

        {/* Search */}
        <Route path="/search" element={<SearchResult />} />
      </Routes>

      {/* ✅ Toast Container (GLOBAL) */}
      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
    </BrowserRouter>
  );
}

export default App;