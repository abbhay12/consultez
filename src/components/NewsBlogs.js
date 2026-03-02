import { useRef } from "react";
import "./NewsBlogs.css";
import img1 from "../assets/css/image/blog-image2.jpg";
import img2 from "../assets/css/image/blog-image3.jpg";
import img4 from "../assets/css/image/blog-image2.jpg";

const blogs = [
  {
    author: "Beckhum .H",
    title: "The Entrepreneur Guide To Work-Life Balance",
    img: img1,
  },
  {
    author: "Robert .Q",
    title: "How Scale Your Business Without Losing Quality",
    img: img2,
  },
  {
    author: "Beckhum .H",
    title: "The Entrepreneur Guide To Work-Life Balance",
    img: img4,
  },
];

export default function NewsBlogs() {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -320, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 320, behavior: "smooth" });
  };

  return (
    <section className="news-section">
      <div className="news-header">
        <span className="news-badge">NEW & BLOGS</span>
        <h2>Our News & Blogs</h2>
        <button className="news-btn">All News & Blogs</button>
      </div>

      <div className="news-slider-wrapper">
        <button className="nav-arrow left" onClick={scrollLeft}>‹</button>

        <div className="news-cards mobile-slider" ref={sliderRef}>
          {blogs.map((item, index) => (
            <div
              key={index}
              className={`news-card ${index === 1 ? "active" : ""}`}
            >
              <div className="img-box">
                <img src={item.img} alt="" />
              </div>

              <div className="news-content">
                <div className="news-meta">
                  <span>{item.author}</span>
                  <span>Comments (03)</span>
                </div>

                <h3>{item.title}</h3>
                <p className="read-more">Read More →</p>
              </div>
            </div>
          ))}
        </div>

        <button className="nav-arrow right" onClick={scrollRight}>›</button>
      </div>

      <div className="dots">
        <span></span>
        <span className="active"></span>
        <span></span>
        <span></span>
      </div>
    </section>
  );
}
