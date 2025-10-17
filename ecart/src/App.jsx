import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./Context/AuthContext";
import { CartProvider } from "./Context/CartContext";
import { WishlistProvider } from "./Context/WishlistContext";
import { ProductProvider } from "./Context/ProductContext"; 



 // For search + category filter 


import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Wishlist from "./Components/Wishlist"; 
import Cart from "./Components/Cart"; 
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import ProductDetails from "./Components/ProductDetails";
import SplashLoader from "./Screens/SplashLoader";  
import All from "./Components/All";
import Profile from "./Pages/Profile";


import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";


function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500); // 2.5 sec splash loader
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashLoader />;
  }

  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <ProductProvider>
            <Router>
              {/* Toast notifications */}
              <ToastContainer position="top-right" autoClose={1500} />

              {/* Navbar */}
              <Navbar />

              {/* Routes */}
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/wishlist" element={<Wishlist />} /> 
                <Route path="/cart" element={<Cart />} /> 
                <Route path="/product/:productId" element={<ProductDetails />} />  
                <Route path="/all" element={<All />} /> 
                <Route path="/profile" element={<Profile />} />

                {/* Add more categories if needed */}
              </Routes>

              {/* Marquee / Footer */}
              <div className="text-center mt-4">
                <marquee behavior="scroll" direction="left">
                  <h5>🛒 Stay home and shop online with ShopNest!</h5>
                </marquee>
              </div>
            </Router>
          </ProductProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider> 

  );
}

export default App;
