import React from 'react';
import '../css/Navbar.css';

const Navbar = () => {
    return (
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">
            <h1>Decorly Events</h1>
          </div>
          <ul className="navbar-menu">
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>
    );
  };

export default Navbar;
