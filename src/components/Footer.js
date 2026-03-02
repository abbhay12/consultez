import "./Footer.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Footer() {
  return (
    <footer className="footer">

      {/* LEFT SIDE */}
      <div className="footer-left">

        {/* Top Info Row */}
        <div className="footer-top">

          <div className="top-item">
            <div className="icon-box"><i className="fas fa-phone"></i></div>
            <div>
              <small>Call Us:</small>
              <p>+1-2345-2345-54</p>
            </div>
          </div>

          <div className="top-item">
            <div className="icon-box"><i className="fas fa-envelope"></i></div>
            <div>
              <small>Email Us:</small>
              <p>info@help.com</p>
            </div>
          </div>

          <div className="top-item">
            <div className="icon-box"><i className="fas fa-location-dot"></i></div>
            <div>
              <small>Hours:</small>
              <p>Daily: 8 AM to 5 PM</p>
            </div>
          </div>

        </div>

        {/* Links Section */}
        <div className="footer-middle">

          <div className="col">
            <h4>Services</h4>
            <ul>
              <li>Digital Marketing</li>
              <li>Innovation Space</li>
              <li>Competitive Analysis</li>
              <li>Market Research</li>
              <li>HR Management</li>
            </ul>
          </div>

          <div className="col">
            <h4>Pages</h4>
            <ul>
              <li>Our Blog</li>
              <li>Success Stories</li>
              <li>Customers Review</li>
              <li>Contact Us</li>
              <li>About Us</li>
            </ul>
          </div>

          <div className="col newsletter">
            <h4>Signup Newsletter</h4>

            <input placeholder="Email Address" />
            <button>
              Sign Up Now <span>→</span>
            </button>

            <div className="social-icons">
              <div><i className="fab fa-facebook-f"></i></div>
              <div><i className="fab fa-twitter"></i></div>
              <div><i className="fab fa-vimeo-v"></i></div>
              <div><i className="fab fa-pinterest-p"></i></div>
            </div>

          </div>

        </div>

        <div className="footer-bottom">
          © Copyright 2025. All Right by <span>Kodesolution</span>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="footer-right">

        <div className="right-content">

          <h2>Have a Project in<br />your Mind?</h2>

          <div className="cta-circle">
            Contact Us <span>↗</span>
          </div>

          <p className="time">
            09 : 00 AM - 10 : 30 PM<br />
            Saturday - Thursday
          </p>

        </div>

      </div>

    </footer>
  );
}
