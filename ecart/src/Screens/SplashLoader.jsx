import React from 'react';
import './SplashLoader.css';
import logo from '../assets/shopnest-logo.png';

const SplashLoader = () => {
  return (
    <div className="splash-container">
        <img src={logo} alt="ShopNest Logo" className="splash-logo" />

      <div className="splash-spinner"></div>
      <p className="splash-text">Welcome to ShopNest</p>
    </div>
  );
};

export default SplashLoader;
