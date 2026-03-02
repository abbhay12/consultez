import "./casesection.css";
import { useRef } from "react";
import img1 from "../assets/css/image/case-image1.jpg";
import img2 from "../assets/css/image/case-image2.jpg";
import img3 from "../assets/css/image/case-image3.jpg";
import img4 from "../assets/css/image/case-image4.jpg";

const cases = [
  {
    tag: "Business Consultation",
    title: "Business Strategy to Cut Costs by 30%",
    img: img1,
  },
  {
    tag: "Digital Agency",
    title: "Transforming Legacy Systems",
    img: img2,
  },
  {
    tag: "Cyber Security",
    title: "Revolutionizing Brand Strategy",
    img: img3,
  },
  {
    tag: "IT Solution",
    title: "Technology and Artificial Maintenance",
    img: img4,
  },
];

export default function CaseStudy() {
  const sliderRef = useRef(null);

  const scroll = (dir) => {
    sliderRef.current.scrollBy({
      left: dir === "left" ? -350 : 350,
      behavior: "smooth",
    });
  };

  return (
    <section className="case-section">
     
      <h2> <br /></h2>

      <div className="case-controls">
      
      </div>

      <div className="case-slider" ref={sliderRef}>
        {cases.map((item, i) => (
          <div className="case-card" key={i}>
            <img src={item.img} alt="" />

            <div className="case-overlay">
              <span>{item.tag}</span>
              <h3>{item.title}</h3>
            </div>

            <div className="case-arrow">↗</div>
          </div>
        ))}
      </div>
    </section>
  );
}

