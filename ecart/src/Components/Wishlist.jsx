// import React from "react";
// import { useWishlist } from "../Context/WishlistContext";
// import { toast } from "react-toastify";
// import "./Wishlist.css"; // ✅ Make sure to import this CSS

// const Wishlist = () => {
//   const { wishlist, removeFromWishlist } = useWishlist();

//   if (!wishlist) return <p>Loading wishlist...</p>;

//   return (
//     <div className="wishlist-container">
//       <h2 className="wishlist-title">❤️ Your Wishlist</h2>

//       {wishlist.length === 0 ? (
//         <p className="empty-text">Your wishlist is empty.</p>
//       ) : (
//         <div className="wishlist-grid">
//           {wishlist.map((item) => (
//             <div className="wishlist-card" key={item.id}>
//               <img
//                 src={item.image}
//                 alt={item.name}
//                 className="wishlist-img"
//               />
//               <h4 className="wishlist-name">{item.name}</h4>
//               <p className="wishlist-price">₹{item.price}</p>
//               <button
//                 className="wishlist-remove-btn"
//                 onClick={() => removeFromWishlist(item.id)}
//               >
//                 Remove
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Wishlist;


import React from "react";
import { useWishlist } from "../Context/WishlistContext";
import "./Wishlist.css"; // apni CSS file import karo

const Wishlist = () => {
  const { wishlist, toggleWishlist } = useWishlist();

  return (
    <div className="wishlist-container">
      <h2>💖 My Wishlist</h2>
      {wishlist.length === 0 ? (
        <p className="empty-wishlist">Your wishlist is empty!</p>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <div className="wishlist-card" key={product.id}>
              <img
                src={product.images?.[0] || "https://via.placeholder.com/250"}
                alt={product.title}
                className="wishlist-img"
              />
              <div className="wishlist-info">
                <h4 className="wishlist-title">{product.title}</h4>
                <p className="wishlist-price">₹{product.price}</p>
                <button
                  className="wishlist-remove-btn"
                  onClick={() => toggleWishlist(product)}
                >
                  Remove from Wishlist
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
