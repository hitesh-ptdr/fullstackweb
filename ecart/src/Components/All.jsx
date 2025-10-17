import React, { useContext } from "react";
import { ProductContext } from "../Context/ProductContext";
import { CartContext } from "../Context/CartContext";
import { WishlistContext } from "../Context/WishlistContext";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

import SliderComponent from "../Slides/Slider";
import "./All.css";

const All = () => {
  const { filteredProducts } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist } = useContext(WishlistContext);

  if (!filteredProducts) return <div>Loading products...</div>;

  return (
    <div className="home-container">
      <SliderComponent />
      <h2 className="home-title">🛍️ Trending Products</h2>

      <div className="product-grid">
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="image-container">
                <img
                  src={product.images?.[0] || "https://via.placeholder.com/250"}
                  alt={product.title}
                  className="product-img"
                />
                <div className="overlay-buttons">
                  <button
                    className="icon-btn"
                    onClick={() => {
                      addToCart(product);
                      toast.success("Added to Cart!");
                    }}
                  >
                    <FaShoppingCart />
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => {
                      toggleWishlist(product);
                      toast.info("Wishlist Updated!");
                    }}
                  >
                    <FaHeart />
                  </button>
                </div>
                <span className="badge">{product.isNew ? "New" : "Sale"}</span>
              </div>

              <div className="product-info">
                <h5 className="product-name">{product.title}</h5>
                <p className="product-price">₹{product.price}</p>
                <Link to={`/product/${product.id}`} className="btn-details">
                  View Details
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default All;
