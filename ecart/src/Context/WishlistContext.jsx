// import { createContext, useState, useContext, useEffect } from "react";
// import { toast } from "react-toastify";

// export const WishlistContext = createContext();

// export const useWishlist = () => useContext(WishlistContext);

// export const WishlistProvider = ({ children }) => {
//   const [wishlist, setWishlist] = useState(() => {
//     const savedWishlist = localStorage.getItem("wishlist");
//     return savedWishlist ? JSON.parse(savedWishlist) : [];     

//   });
     
//    useEffect(()=> {

//     localStorage.setItem("wishlist", JSON.stringify(wishlist)); 
//    }, [wishlist]);   

//   const toggleWishlist = (product) => {
//     const exists = wishlist.find((p) => p.id === product.id);
//     if (exists) {
//       setWishlist(wishlist.filter((p) => p.id !== product.id));
//       toast.error("Removed from wishlist!");
//     } else {
//       // ✅ Ensure consistent structure
//       const wishlistItem = {
//         id: product.id,
//         name: product.title || product.name,
//         price: product.price,
//         image:
//           product.image ||
//           product.images?.[0] ||
//           "https://via.placeholder.com/200",
//       };

//       setWishlist([...wishlist, wishlistItem]);
//       toast.success("Added to wishlist!");
//     }
//   };

//   const removeFromWishlist = (id) => {
//     setWishlist(wishlist.filter((item) => item.id !== id));
//     toast.warn("Item removed from wishlist");
//   };

//   return (
//     <WishlistContext.Provider
//       value={{ wishlist, toggleWishlist, removeFromWishlist }}
//     >
//       {children}
//     </WishlistContext.Provider>
//   );
// };


// src/Context/WishlistContext.jsx


import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";
import { toast } from "react-toastify";

// Create context
const WishlistContext = createContext();

// Provider component
export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);

  // Fetch wishlist from backend when user changes
  useEffect(() => {
    const fetchWishlist = async () => {
      if (!user) return setWishlist([]);
      try {
        const res = await axios.get("http://localhost:3000/api/wishlist", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setWishlist(res.data);
      } catch (err) {
        console.error("Wishlist fetch error:", err);
      }
    };
    fetchWishlist();
  }, [user]);

  // Add or remove product
  const toggleWishlist = async (product) => {
    if (!user) {
      toast.error("❌ Please login to manage wishlist");
      return;
    }

    const exists = wishlist.find((p) => p.id.toString() === product.id.toString());

    try {
      if (exists) {
        const res = await axios.delete(`http://localhost:3000/api/wishlist/remove/${product.id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setWishlist(res.data);
        toast.info("Removed from Wishlist!");
      } else {
        const res = await axios.post(
          "http://localhost:3000/api/wishlist/add",
          product,
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );
        setWishlist(res.data);
        toast.success("Added to Wishlist!");
      }
    } catch (err) {
      console.error("Wishlist toggle error:", err);
      toast.error("Wishlist update failed");
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

// Hook to use wishlist
export const useWishlist = () => useContext(WishlistContext);

// Also export WishlistContext itself if someone wants direct access
export { WishlistContext };
