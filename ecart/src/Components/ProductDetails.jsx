// import React, { useEffect, useState, useContext } from "react";
// import { useParams } from "react-router-dom";
// import { CartContext } from "../Context/CartContext";
// import { WishlistContext } from "../Context/WishlistContext";
// import { toast } from "react-toastify";

// const ProductDetails = () => {
//   const { productId } = useParams();
//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const { addToCart } = useContext(CartContext);
//   const { toggleWishlist } = useContext(WishlistContext);

//   // ✅ Fetch product from API
//   useEffect(() => {
//     const fetchProduct = async () => {
//       setLoading(true);
//       try {
//         const res = await fetch(`https://dummyjson.com/products/${productId}`);
//         if (!res.ok) throw new Error("Product not found!");
//         const data = await res.json();
//         setProduct(data);
//       } catch (err) {
//         console.error("Error fetching product:", err);
//         toast.error("Failed to load product!");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProduct();
//   }, [productId]);

//   if (loading)
//     return <div className="text-center mt-5 fs-4 text-muted">Loading product details...</div>;
//   if (!product)
//     return <div className="text-center mt-5 fs-4 text-danger">Product not found!</div>;

//   return (
//     <div className="container mt-5 mb-5">
//       <div className="row align-items-center">
//         {/* 🖼️ Product Image */}
//         <div className="col-md-6 text-center">
//           <img
//             src={product.images?.[0] || "https://via.placeholder.com/400"}
//             alt={product.title}
//             className="img-fluid rounded shadow-sm"
//             style={{ maxHeight: "400px", objectFit: "contain" }}
//           />
//         </div>

//         {/* 📋 Product Details */}
//         <div className="col-md-6">
//           <h2 className="fw-bold">{product.title}</h2>
//           <p className="text-muted mb-2">
//             <strong>Category:</strong> {product.category}
//           </p>
//           <p className="text-secondary">{product.description}</p>
//           <h4 className="text-success mb-3">₹{product.price}</h4>

//           {/* Buttons */}
//           <button
//             className="btn btn-success me-3"
//             onClick={() => {
//               addToCart(product);
//               toast.success("✅ Added to Cart!");
//             }}
//           >
//             🛒 Add to Cart
//           </button>

//           <button
//             className="btn btn-warning"
//             onClick={() => {
//               toggleWishlist(product);
//               toast.info("💛 Wishlist Updated!");
//             }}
//           >
//             ❤️ Add / Remove Wishlist
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetails;


// src/Components/ProductDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";
import { toast } from "react-toastify";

const ProductDetails = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const { toggleWishlist } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${productId}`);
        const data = await res.json();
        setProduct(data);
      } catch {
        toast.error("Failed to load product");
      }
    };
    fetchProduct();
  }, [productId]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <img
            src={product.images?.[0] || "https://via.placeholder.com/300"}
            alt={product.title}
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-6">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <h4>₹{product.price}</h4>
          <button
            className="btn btn-success me-2"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
          <button
            className="btn btn-warning"
            onClick={() => toggleWishlist(product)}
          >
            ❤️ Add / Remove Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
