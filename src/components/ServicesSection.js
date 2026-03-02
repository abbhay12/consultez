import { useEffect, useRef } from "react";
import "./ServicesSection.css";

import pic1 from "../assets/css/image/service-image1.jpg";
import pic2 from "../assets/css/image/service-image2.jpg";
import pic3 from "../assets/css/image/service-image3.jpg";
import shapeBg from "../assets/css/image/service-shape.png";

export default function BrandServices() {
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("bs-show");
          }
        });
      },
      { threshold: 0.3 }
    );

    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const data = [
    { id: "03", title: "Branding Consulting", image: pic1 },
    { id: "01", title: "Market Research", image: pic2 },
    { id: "02", title: "Financial Consulting", image: pic3 },
  ];

  return (
    <section className="bs-section">
      {/* Background Shape */}
      <img src={shapeBg} className="bs-bg-shape" alt="shape" />

      <div className="bs-wrapper">
        <div className="bs-header">
          <div>
            <span className="bs-badge">SERVICE AREA</span>
            <h2>
              Empowering Your Brand <br /> Innovative Solutions
            </h2>
          </div>

          <button className="bs-btn">All Services</button>
        </div>

        <div className="bs-grid">
          {data.map((item, index) => (
            <div
              className="bs-card"
              key={index}
              ref={(el) => (itemRefs.current[index] = el)}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div className="bs-img-box">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="bs-info">
                <span className="bs-no">{item.id}</span>
                <h3>{item.title}</h3>
                <p>Sed ut perspiciatis unde is voluptatem accusant doloremque.</p>
                <div className="bs-arrow">→</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
