import { useState } from "react";
import "./ContactCards.css";

export default function ContactCards() {
  const [active, setActive] = useState(null);

  return (
    <div className="contact-grid">
      {/* Address */}
      <div
        className={`contact-box ${active === 1 ? "active" : ""}`}
        onClick={() => setActive(1)}
      >
        <div className="icon">
          {/* HOME ICON */}
          <svg viewBox="0 0 24 24">
            <path d="M3 11L12 3l9 8" />
            <path d="M5 10v10h14V10" />
          </svg>
        </div>
        <h3>Address Line</h3>
        <p>
          Bowery St, New York, 37 USA <br />
          NY 10013, USA
        </p>
      </div>

      {/* Phone */}
      <div
        className={`contact-box ${active === 2 ? "active" : ""}`}
        onClick={() => setActive(2)}
      >
        <div className="icon">
          {/* PHONE ICON */}
          <svg viewBox="0 0 24 24">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2
              A19.8 19.8 0 0 1 3 5.18
              2 2 0 0 1 5 3h3
              a2 2 0 0 1 2 1.72
              12.7 12.7 0 0 0 .7 2.81
              2 2 0 0 1-.45 2.11L9.91 11.91
              a16 16 0 0 0 6.18 6.18l1.27-1.27
              a2 2 0 0 1 2.11-.45
              12.7 12.7 0 0 0 2.81.7
              A2 2 0 0 1 22 16.92z" />
          </svg>
        </div>
        <h3>Address Line</h3>
        <p>
          +1255 - 568 - 6523 4374-221 <br />
          +1255 - 568 - 6523
        </p>
      </div>

      {/* Mail */}
      <div
        className={`contact-box ${active === 3 ? "active" : ""}`}
        onClick={() => setActive(3)}
      >
        <div className="icon">
          {/* MAIL ICON */}
          <svg viewBox="0 0 24 24">
            <path d="M4 4h16v16H4z" />
            <path d="M22 6l-10 7L2 6" />
          </svg>
        </div>
        <h3>Mail Adress</h3>
        <p>
          email@example.com <br />
          info@yourdomain.com
        </p>
      </div>
    </div>
  );
}
