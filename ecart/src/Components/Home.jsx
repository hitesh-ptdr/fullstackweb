import React from "react";
import Banner from "./Banner";
import CategoryShowcase from "./CategoryShowcase";
import AdsSection from "./AdsSection";
import SocialMedia from "../Components/SocialMedia";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-wrapper">
      {/* 🔹 Hero Banner / Slider */}
      <Banner />

      {/* 🔹 Category Highlights */}
      <CategoryShowcase />

      {/* 🔹 Promotional Ads / Offers */}
      <AdsSection />

      {/* 🔹 Footer */}
      <SocialMedia />
    </div>
  );
};

export default Home;
