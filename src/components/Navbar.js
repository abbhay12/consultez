import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* DESKTOP TOP BAR */}
      <div className="topbar">
        <div className="top-left">
          <span>needhelp@company.com</span>
          <span>6391 Elgin St. Celina, Delaware 10299</span>
        </div>
        <div className="top-right">
          <a href="#">About</a>
          <a href="#">Faqs</a>
          <a href="#">Contact</a>
        </div>
      </div>

      <header className="header">
        <div className="logo">Consultez</div>

        <nav className="nav">
          <ul>
            <li className="dropdown">
              <span>Home</span>
              <ul className="menu">
                <li><Link to="/">Home Page 01</Link></li>
                <li><Link to="/">Home Page 02</Link></li>
              </ul>
            </li>

            <li className="dropdown">
              <span>Pages</span>
              <ul className="menu">
                <li><Link to="/about">About</Link></li>
                <li><Link to="/">Faq</Link></li>
                <li><Link to="/">Pricing</Link></li>
                <li><Link to="/">Team</Link></li>
              </ul>
            </li>

            <li className="dropdown">
              <span>Services</span>
              <ul className="menu">
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/services">Service Details</Link></li>
              </ul>
            </li>

            <li className="dropdown">
              <span>Portfolio</span>
              <ul className="menu">
                <li><Link to="/portfolio">Portfolio</Link></li>
                <li><Link to="/portfolio">Portfolio Details</Link></li>
              </ul>
            </li>

            <li className="dropdown">
              <span>News</span>
              <ul className="menu">
                <li><Link to="/news">News Grid</Link></li>
                <li><Link to="/news">News Details</Link></li>
              </ul>
            </li>

            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        {/* DESKTOP CTA */}
        <Link to="/contact" className="cta-btn">Contact Now</Link>

        {/* MOBILE BUTTON */}
        <button className="mobile-btn" onClick={() => setMobileOpen(true)}>
          ☰
        </button>
      </header>

      {/* OVERLAY */}
      {mobileOpen && (
        <div className="mobile-overlay" onClick={() => setMobileOpen(false)} />
      )}

      {/* MOBILE MENU (UNCHANGED) */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <div className="mobile-top">
          <div className="logo">Consultez</div>
          <button className="close" onClick={() => setMobileOpen(false)}>✕</button>
        </div>

        <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setMobileOpen(false)}>About</Link>
        <Link to="/services" onClick={() => setMobileOpen(false)}>Services</Link>
        <Link to="/portfolio" onClick={() => setMobileOpen(false)}>Portfolio</Link>
        <Link to="/news" onClick={() => setMobileOpen(false)}>News</Link>
        <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>

        <div className="mobile-details">
          <p className="label">CALL NOW</p>
          <p>+92 (8800) - 98670</p>

          <p className="label">SEND EMAIL</p>
          <p>help@company.com</p>

          <p className="label">OPEN HOURS</p>
          <p>Mon - Sat 8:00 - 6:30</p>
          <p>Sunday - CLOSED</p>
        </div>
      </div>
    </>
  );
}
