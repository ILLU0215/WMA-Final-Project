import React from "react";
import { Link } from "react-router-dom";

function Navbar({ toggleTheme }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="nav-logo">🚗</span>
        <h1>DriveNow</h1>
      </div>
      <ul className="nav-links">
        <li><Link to="/"><span className="nav-icon">🏠</span> Home</Link></li>
        <li><Link to="/cars"><span className="nav-icon">🚙</span> Cars</Link></li>
        <li><Link to="/booking"><span className="nav-icon">📅</span> Book</Link></li>
      </ul>
      <button onClick={toggleTheme} className="theme-toggle">🌙</button>
    </nav>
  );
}

export default Navbar;
