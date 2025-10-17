import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import "./Social.css";

const SocialMedia = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        
        <div className="footer-brand">
          <h2>ShopNest</h2>
          <p>ShopNest: Discover the perfect blend of style and functionality with ShopNest. Your go-to e-commerce store for premium home decor and essentials that make every space feel like home..</p>
        </div>

        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-container">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon facebook">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon twitter">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon instagram">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon linkedin">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: support@ShopNest.com</p>
          <p>Phone: +91 9109095811</p>
          <p>Location: Indore, India</p>
        </div>

        <div className="footer-newsletter">
          <h4>Subscribe</h4>
          <p>Get updates about new arrivals and offers.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        <div className="footer-language">
          <h4>Language</h4>
          <select>
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="es">Español</option>
          </select>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ShopNest. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default SocialMedia;
