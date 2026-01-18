import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ===== Top Info Bar ===== */}
      <div className="topbar">
        <div className="topbar-container">
          <div className="top-left">
            <span>✉ needhelp@company.com</span>
            <span>📍 6391 Elgin St. Celina, Delaware 10299</span>
          </div>

          <div className="top-right">
            <span>About</span>
            <span>Faqs</span>
            <span>Contact</span>
            <span>f</span>
            <span>◯</span>
            <span>X</span>
            <span>in</span>
          </div>
        </div>
      </div>

      {/* ===== Main Navbar ===== */}
      <header className="navbar">
        <div className="nav-container">

          {/* Logo */}
          <div className="logo">
            <span className="logo-icon">▲</span>
            Consultez
          </div>

          {/* Links */}
          <ul className={`nav-links ${open ? "active" : ""}`}>
            <li>Home</li>
            <li>Pages</li>
            <li>Services</li>
            <li>Portfolio</li>
            <li>News</li>
            <li>Contact</li>
          </ul>

          {/* Button */}
          <button className="contact-btn">Contact Now</button>

          {/* Hamburger */}
          <div className="hamburger" onClick={() => setOpen(!open)}>
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>
      </header>
    </>
  );
}
