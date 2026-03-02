import { useState } from "react";
import "./ServicesSections.css";

const services = [
  {
    id: "01",
    title: "Business Strategy",
    icon: "🧠",
    desc: "",
  },
  {
    id: "02",
    title: "Strategic Planning",
    icon: "📋",
    desc: "Whether it's creating a visually captivating brand identity, designing immersive digital experiences, or developing strategic marketing campaigns",
  },
  {
    id: "03",
    title: "Marketing & Branding",
    icon: "📢",
    desc: "",
  },
  {
    id: "04",
    title: "Sales Consulting",
    icon: "📊",
    desc: "",
  },
  {
    id: "05",
    title: "Financial Consulting",
    icon: "💰",
    desc: "",
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState(1);

  return (
    <section className="services-section">
      <div className="services-container">

        {/* LEFT SIDE */}
        <div className="services-left">
          <span className="services-badge">SERVICES</span>

          <h2>
            Solutions Drive Business <br /> Sustain Growth
          </h2>

          <p>
            Business consulting is a dynamic and multifaceted field that plays a pivotal role in helping organizations thrive in today's competitive landscape.
          </p>

          <ul>
            <li>✔ Optimized Sprint Planning</li>
            <li>✔ Incremental Delivery Approach</li>
            <li>✔ Continuous Improvement</li>
            <li>✔ Delivering Innovative</li>
          </ul>

          <button className="services-btn">View All Services →</button>
        </div>

        {/* RIGHT SIDE */}
        <div className="services-right">
          {services.map((item, index) => (
            <div
              key={item.id}
              className={`service-card ${active === index ? "active" : ""}`}
              onClick={() => setActive(index)}
            >
              <div className="service-header">
                <span className="service-icon">{item.icon}</span>
                <h4>{item.title}</h4>
                <span className="service-num">{item.id}</span>
              </div>

              {active === index && item.desc && (
                <p className="service-desc">{item.desc}</p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
