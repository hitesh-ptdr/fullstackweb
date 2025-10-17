// // src/Context/CartContext.jsx
// import { createContext, useState, useContext , useEffect} from "react";

// export const CartContext = createContext();

// export const useCart = () => useContext(CartContext);

// export const CartProvider = ({ children }) => {
//   const [cart, setCart] = useState(() => {
//     const savedCart = localStorage.getItem("cart");
//     return savedCart? JSON.parse(savedCart) : []; 
//   }) ; 
//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart)); 
//   }, [cart]); 

//   const addToCart = (product) => {
//     // prevent duplicate product
//     setCart((prev) =>
//       prev.some((p) => p.id === product.id) ? prev : [...prev, product]
//     );  
//   };

//   const removeFromCart = (productId) => {
//     setCart((prev) => prev.filter((p) => p.id !== productId));
//   };

//   return (
//     <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
//       {children}
//     </CartContext.Provider>
//   );
// };


import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";
import { toast } from "react-toastify";

// Create context
const CartContext = createContext();

// Provider component
export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);

  // Fetch cart from backend when user changes
  useEffect(() => {
    const fetchCart = async () => {
      if (!user) return setCart([]);
      try {
        const res = await axios.get("http://localhost:3000/api/cart", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setCart(res.data);
      } catch (err) {
        console.error("Cart fetch error:", err);
      }
    };
    fetchCart();
  }, [user]);

  // Add product to cart
  const addToCart = async (product) => {
    if (!user) {
      toast.error("❌ Please login to add to cart");
      return;
    }

    const exists = cart.find((p) => p.id.toString() === product.id.toString());

    try {
      if (exists) {
        toast.info("Product already in cart");
      } else {
        const res = await axios.post(
          "http://localhost:3000/api/cart/add",
          product,
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );
        setCart(res.data);
        toast.success("Added to Cart!");
      }
    } catch (err) {
      console.error("Add to cart error:", err);
      toast.error("Failed to add to cart");
    }
  };

  // Remove product from cart
  const removeFromCart = async (productId) => {
    try {
      const res = await axios.delete(`http://localhost:3000/api/cart/remove/${productId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setCart(res.data);
      toast.info("Removed from cart");
    } catch (err) {
      console.error("Remove from cart error:", err);
      toast.error("Failed to remove from cart");
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

// Hook to use cart context
export const useCart = () => useContext(CartContext);

// Also export CartContext itself in case someone wants direct access
export { CartContext };
