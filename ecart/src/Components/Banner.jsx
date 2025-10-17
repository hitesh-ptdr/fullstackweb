// import React from "react";
// import "./Banner.css";

// const banners = [
//   "",
//  "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=1600&q=80",
//   "https://images.unsplash.com/photo-1616628189331-0fcabe08b7b3?auto=format&fit=crop&w=1600&q=80",
// ];

// const Banner = () => {
//   const [current, setCurrent] = React.useState(0);

//   React.useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % banners.length);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section className="banner">
//       <img src={banners[current]} alt="ShopNest Banner" className="banner-img" />
//       <div className="banner-overlay">
//         <h1>Shop the Best Deals!</h1>
//         <p>Exclusive collections curated for you</p>
//       </div>
//     </section>
//   );
// };

// export default Banner;

// Banner.jsx
// Banner.jsx
import React, { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "./Banner.css";


const banners = [
  "https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=1600",
     "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=80",
   "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",];
  





const Banner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Manual next
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  // Manual prev
  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? banners.length - 1 : prev - 1
    );
  };

  // Go to slide
  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="banner">
      {banners.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Banner ${index}`}
          className={`banner-img ${index === currentIndex ? "active" : ""}`}
        />
      ))}

      <div className="banner-overlay">
        <h1>Shop the Best Deals!</h1>
        <p>Exclusive collections curated for you</p>
      </div>

      {/* Arrows */}
      <div className="banner-arrows">
        <FaArrowLeft className="arrow left" onClick={prevSlide} />
        <FaArrowRight className="arrow right" onClick={nextSlide} />
      </div>

      {/* Dots */}
      <div className="banner-dots">
        {banners.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Banner;
