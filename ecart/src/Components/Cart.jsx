import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { toast } from "react-toastify";
import "./Cart.css";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  if (!cart) return <p className="text-center mt-5">Loading cart...</p>;

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-container">
      <h2>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-card" key={item.id}>
                <img
                  src={item.image || item.images?.[0] || "https://via.placeholder.com/150"}
                  alt={item.title}
                />
                <div className="cart-info">
                  <h4>{item.title || item.name}</h4>
                  <p>₹{item.price}</p>
                  <button
                    className="remove-btn"
                    onClick={() => {
                      removeFromCart(item.id);
                      toast.warn("🗑️ Removed from Cart");
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
            <button
              className="checkout-btn"
              onClick={() => toast.success("🎉 Order Placed Successfully!")}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
