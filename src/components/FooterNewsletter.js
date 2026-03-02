import "./FooterNewsletter.css";



import logo from "../assets/css/image/logo.png"; // put your logo here

export default function SiteFooter() {
  return (
    <footer className="site-footer">

      {/* ---------- TOP BAR ---------- */}
      <div className="sf-topbar">
        <div className="sf-container sf-top-grid">

          <div className="sf-logo-box">
            <img src={logo} alt="Consultez" />
          </div>

          <h3 className="sf-news-title">Subscribe Newsletter</h3>

          <div className="sf-news-form">
            <input type="email" placeholder="Email Address" />
            <button>Sign Up →</button>
          </div>

        </div>
      </div>

      {/* ---------- MAIN CONTENT ---------- */}
      <div className="sf-main">
        <div className="sf-container sf-main-grid">

          {/* LEFT */}
          <div className="sf-left">
            <h2>
              Ready Discover More? <br /> Contact Us Today!
            </h2>
            <p>No credit card requirement it's full free for all</p>

            <input type="email" placeholder="Email Address" />
            <button className="sf-cta-btn">Sign Up Now →</button>
          </div>

          {/* SERVICES */}
          <div className="sf-column">
            <h4>Services</h4>
            <ul>
              <li>Business Plan</li>
              <li>Growth Strategy</li>
              <li>Strategic planning</li>
              <li>Workflow Automation</li>
              <li>Lead Generation</li>
              <li>Financial Planning</li>
            </ul>
          </div>

          {/* LOCATION */}
          <div className="sf-column">
            <h4>Locations</h4>
            <p>
              55 Main Street, 2nd block <br />
              Malborne, Australia
            </p>

            <h4 className="sf-contact-title">Contact</h4>
            <p>support@gmail.com</p>
            <p className="sf-phone">+880 (123) 456 88</p>
          </div>

        </div>

        <div className="sf-globe"></div>
      </div>

      {/* ---------- BOTTOM ---------- */}
      <div className="sf-bottom">
        <div className="sf-container sf-bottom-grid">

          <p>Copyright ©2025, Business All Rights Reserved</p>

          <div className="sf-scroll-btn">↑</div>

          <div className="sf-socials">
            <span>f</span>
            <span>x</span>
            <span>v</span>
            <span>p</span>
          </div>

        </div>
      </div>

    </footer>
  );
}
