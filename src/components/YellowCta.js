import "./YellowCta.css";
import gridImg from "../assets/css/image/cta-line.png";

export default function CtaFooterSection() {
  return (
    <section className="cta-footer-section">

      {/* ===== Yellow CTA Card ===== */}
      <div
        className="cta-card-full"
        style={{ backgroundImage: `url(${gridImg})` }}
      >
        <div className="cta-card-left">
          <h2>
            Looking For Professional <br /> Business Consultant ?
          </h2>
          <p>
            At vero eos et accusamus et iusto odio dignissimos ducimus qui
            blanditiis praesentium voluptatum deleniti atque corrupti dolores.
          </p>
        </div>

        <div className="cta-card-right">
          <button className="cta-main-btn">
            Get Started Free ↗
          </button>
          <span>No credit card required</span>
        </div>
      </div>

      {/* ===== Footer Content ===== */}
      <div className="footer-main-wrap">

        <div className="footer-col brand">
          <h3>Consult ez</h3>
          <p>
            At vero eos et accusamus iusto odio dignissimos ducimus blanditiis.
          </p>

          <div className="footer-input">
            <input type="email" placeholder="Email Address" />
            <button>↗</button>
          </div>
        </div>

        <div className="footer-col">
          <h4>Resource</h4>
          <ul>
            <li>Product</li>
            <li>Services</li>
            <li>About Us</li>
            <li>Benefits</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Quick Link</h4>
          <ul>
            <li>Features</li>
            <li>Pricing Plan</li>
            <li>Best Program</li>
            <li>Press Kit</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Team Member</li>
            <li>Reviews</li>
            <li>Latest News</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p>📍 55 Main Street, 2nd block Melbourne, Australia</p>
          <p>✉ support@gmail.com</p>
          <p>☎ +000 (123) 44 55</p>
        </div>

      </div>

      <div className="footer-bottom-bar">
        <p>Copyright ©2025, Design All Rights Reserved</p>
        <div className="footer-links">
          <span>Faqs</span>
          <span>Setting</span>
          <span>Privacy</span>
          <span>Contact</span>
        </div>
      </div>

    </section>
  );
}
