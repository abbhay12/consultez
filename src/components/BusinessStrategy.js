import { useState, useEffect } from "react";
import "./BusinessStrategy.css";

import strategyImg from "../assets/css/image/strategy-image.jpg";
import statsImg from "../assets/css/image/strategy-info.png";

export default function BusinessStrategy() {
  const [active, setActive] = useState(1);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 300);
  }, []);

  const items = [
    {
      title: "Ensure Business Continuity",
      desc: "Drive innovation faster with world-class tech teams. We'll connect you with a fully remote team.",
    },
    {
      title: "Browser Safety & Protection",
      desc: "Protect systems and users with next generation browser security tools.",
    },
    {
      title: "Cutting-Edge IT Solutions",
      desc: "Modern IT architecture for scalable digital transformation.",
    },
    {
      title: "Expert Guidance & Assistance",
      desc: "Professional consultants guiding your digital journey.",
    },
  ];

  return (
    <section className="bs-section">
      <div className="bs-wrapper">

        {/* LEFT IMAGE AREA */}
        <div className={`bs-image-box ${animate ? "show" : ""}`}>
          <img src={strategyImg} className="main-img" alt="strategy" />
          <img src={statsImg} className="stats-img" alt="stats" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="bs-content">
          <span className="bs-badge">BUSINESS STRATEGY</span>

          <h2>
            Driving Success Through <br />
            Tailored Solutions And <br />
            Proven Expertise.
          </h2>

          <div className="bs-accordion">
            {items.map((item, index) => (
              <div
                key={index}
                className={`bs-item ${active === index ? "active" : ""}`}
                onClick={() => setActive(index)}
              >
                <div className="bs-title">
                  {item.title}
                  <span>{active === index ? "−" : "+"}</span>
                </div>

                {active === index && (
                  <p className="bs-desc">{item.desc}</p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
