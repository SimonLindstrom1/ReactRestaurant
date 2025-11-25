import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css"; 


export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="header">
      {/* Left side — Site name */}
      <div className="header-left">
        <Link to="/" className="brand">
          Restaurant SPA
        </Link>
      </div>

      {/* Desktop menu */}
      <div className="header-right desktop-menu">
        <Link to="/menu">Menu</Link>
        <Link to="/booking">Booking</Link>
        <Link to="/login">Login</Link>
      </div>

      {/* Mobile hamburger button */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <Link onClick={() => setMenuOpen(false)} to="/menu">Menu</Link>
          <Link onClick={() => setMenuOpen(false)} to="/booking">Booking</Link>
          <Link onClick={() => setMenuOpen(false)} to="/login">Login</Link>
        </div>
      )}
    </nav>
  );
}
