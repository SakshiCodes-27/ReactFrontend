import React, { useState, useMemo } from "react";
import "./SearchBar.css";
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";   // ✅ Added useLocation
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faShoppingCart, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import AuthForm from "./Authform";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [showAuthForm, setShowAuthForm] = useState(false);
  const [searchResult, setSearchResult] = useState(null); 

  const navigate=useNavigate();

  const location = useLocation();  // ✅ Check current route

  // Cart
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Products from Redux
  const vegItems = useSelector((state) => state.veg.vegItems);
  const nonVegItems = useSelector((state) => state.nonveg.nonVegItems);
  const snackItems = useSelector((state) => state.snack.snackItems);
  const beverageItems = useSelector((state) => state.beverage.beverageItems);

  const allProducts = useMemo(
    () => [...vegItems, ...nonVegItems, ...snackItems, ...beverageItems],
    [vegItems, nonVegItems, snackItems, beverageItems]
  );

  // Search handler
  const handleSearch = () => {
    if (!query.trim()) return;

    const result = allProducts.find((item) =>
      item.name.toLowerCase().includes(query.trim().toLowerCase())
    );

    if (result) {
      setSearchResult(result);
    } else {
      setSearchResult(null);
      alert("Dish not available");
    }

    setQuery("");
  };

  return (
    <>
      <div className="search-bar-container">
        <div className="logo">
          <img src="/foody.png" alt="Logo" />
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search for yummy food..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={handleSearch}>
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>
        </div>

        <div className="user-actions">
          <FontAwesomeIcon
            icon={faUser}
            title="Login"
            className="login-icon"
            // onClick={() => setShowAuthForm(true)}
                    onClick={() => navigate("/login")} // ✅ Navigate to login page

          />

          <Link to="/cart" className="cart-icon">
            <FontAwesomeIcon icon={faShoppingCart} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>
        </div>
      </div>
      {/* Display dish if found */}
{searchResult && (
  <div className="search-result-card">
    
    <button
      className="close-btn"
      onClick={() => setSearchResult(null)} // Clear search result
    >
      ×
    </button>
    <img
      src={searchResult.img.startsWith("http") ? searchResult.img : `/images/${searchResult.img}`}
      alt={searchResult.name}
      className="search-result-image"
    />
    <div className="search-result-info">
      <h4>{searchResult.name}</h4>
      <p>₹{searchResult.price}</p>
    </div>
  </div>
)}


      {/* Auth form modal — only show when NOT on /auth route */}
      {showAuthForm && location.pathname !== "/auth" && (
        <div
          className="auth-modal-overlay"
          onClick={() => setShowAuthForm(false)}
        >
          <div
            className="auth-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <AuthForm closeModal={() => setShowAuthForm(false)} />
          </div>
        </div>
      )}
    </>
  );
};

export default SearchBar;


