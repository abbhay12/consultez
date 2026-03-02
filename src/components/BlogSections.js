import "./BlogSection.css";

import blog1 from "../assets/css/image/blog-two-image1.jpg";
import blog2 from "../assets/css/image/blog-two-image2.jpg";
import blog3 from "../assets/css/image/blog-two-image3.jpg";

const blogs = [
  {
    id: 1,
    date: "15 December,2025",
    title: "We Focus On The Solutions Not On The Problems",
    img: blog1,
  },
  {
    id: 2,
    date: "20 December,2025",
    title: "How To Create Viral Content That Drives Sales",
    img: blog2,
  },
  {
    id: 3,
    date: "31 December,2025",
    title: "How AI Is Changing The Future Of Online Shopping",
    img: blog3,
  },
];

export default function BlogSection() {
  return (
    <section className="blog-section">
      <div className="blog-header">
        <span className="blog-badge">NEW & BLOGS</span>
        <h2>Read All Our Consulting</h2>
      </div>

      <div className="blog-grid">
        {blogs.map((blog) => (
          <div className="blog-card" key={blog.id}>
            <div className="blog-img">
              <img src={blog.img} alt="blog" />
              <span className="blog-date">{blog.date}</span>
            </div>

            <div className="blog-content">
              <div className="blog-meta">
                <span>👤 By admin</span>
                <span>💬 Comments (05)</span>
              </div>

              <h3>{blog.title}</h3>

              <button className="blog-btn">Read More →</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
