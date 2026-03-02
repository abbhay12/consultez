import { useEffect, useState } from "react";
import "./Hero.css";

const slides = [
  "", // image 1 (handled in CSS)
  "", // image 2
  "", // image 3
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className={`hero hero-bg-${index}`}>
      <div className="hero-overlay"></div>
     <div className="hero-shape"></div>

      {/* empty image tag as requested */}
      <img src="banner-image1.jpg" alt="" className="hero-hidden-img" />

      <div className="hero-content">
        <span className="hero-tag">GROWTH, INNOVATION, AND SUCCESS</span>

        <h1>
          Transforming <br />
          <span>Business Growth</span>
          <br />
          Drive Success
        </h1>

        <button className="hero-btn">Free Consultation</button>
      </div>

      <div className="hero-right-text">
        Take your brand to new heights <br />
        Agency offering everything <br />
        from strategy business.
      </div>

      <div className="scroll-icon">⌄</div>
    </section>
  );
}
