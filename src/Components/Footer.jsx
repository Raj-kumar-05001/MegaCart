
import React from "react";
import { Link } from "react-router-dom";
import "./CSS/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-section footer-brand">
          <h2><span>Mega</span>Cart</h2>
          <p>
            We provide simple and reliable solutions to help
            you explore, connect and grow. Join us and be
            part of our journey.
          </p>

          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">f</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">◎</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">in</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">𝕏</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Useful Links */}
        <div className="footer-section">
          <h3>Useful Links</h3>
          <ul>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Sign Up</Link></li>
            <li><Link to="#">Privacy Policy</Link></li>
            <li><Link to="#">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <ul className="contact-info">
            <li>📍 Lucknow, India</li>
            <li>✉️ support@example.com</li>
            <li>📞 +91 98765 43210</li>
          </ul>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} MegaCart. All Rights Reserved.
        </p>

        <p>Designed By Raj Kumar Shukla</p>
      </div>
    </footer>
  );
};

export default Footer;
  