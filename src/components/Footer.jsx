import React from 'react';
import '../css/Footer.css';

const Footer = () => {
    return (
      <footer id="contact" className="footer">
        <div className="footer-content">
          <div className="footer-about">
            <h2>Decorly Events</h2>
            <p>
              We specialize in venue decoration, photography, and complete event management 
              to make your celebrations elegant, memorable, and stress-free.
            </p>
          </div>
  
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
  
          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>📍 Pokhara, Nepal</p>
            <p>📞 +977-9812345678</p>
            <p>📧 decorlyevents@gmail.com</p>
          </div>
        </div>
  
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Decorly Events. All rights reserved.</p>
        </div>
      </footer>
    );
  };

export default Footer;
