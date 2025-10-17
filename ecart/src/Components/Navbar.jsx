import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaUserCircle,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useAuth } from "../Context/AuthContext";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";
import { ProductContext } from "../Context/ProductContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { category, setCategory, handleSearch } = useContext(ProductContext);

  const [search, setSearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const categories = [
    "All",
    "laptops",
    "fragrances",
    "groceries",
    "home-decoration",
    "furniture",
    "mens-shoes",
  ];

  const onSearch = () => {
    if (search.trim()) {
      handleSearch(search);
      navigate("/all");
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="custom-navbar">
      <div className="logo">
        <Link to="/" onClick={() => setMobileMenuOpen(false)}>
          ShopNest
        </Link>
      </div>

      <div
        className="mobile-menu-icon"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <div className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
        {categories.map((cat) => (
          <button
            key={cat}
            className={category === cat ? "active" : ""}
            onClick={() => {
              setCategory(cat === "All" ? "" : cat); // ❌ All = empty string
              navigate("/all");
              setMobileMenuOpen(false);
            }}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="search-cart">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSearch()}
          />
          <button onClick={onSearch}>
            <FaSearch />
          </button>
        </div>

        <Link to="/wishlist" className="icon-link" onClick={() => setMobileMenuOpen(false)}>
          <FaHeart />
          <span className="badge">{wishlist.length}</span>
        </Link>

        <Link to="/cart" className="icon-link" onClick={() => setMobileMenuOpen(false)}>
          <FaShoppingCart />
          <span className="badge">{cart.length}</span>
        </Link>

{user ? (
  <Link
    to="/profile"
    className="user-btn"
    onClick={() => setMobileMenuOpen(false)}
  >
    <FaUserCircle /> {user.name.split(" ")[0]} {/* First name */}
  </Link>
) : (
  <Link
    to="/login"
    className="user-btn"
    onClick={() => setMobileMenuOpen(false)}
  >
    <FaUserCircle /> Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
     
  
