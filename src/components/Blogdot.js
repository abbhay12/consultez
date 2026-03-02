import "./BlogSection.css";

const blogs = [
  {
    id: 1,
    date: "15 December, 2025",
    title: "We Focus On The Solutions Not On The Problems",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80",
  },
  {
    id: 2,
    date: "20 December, 2025",
    title: "How To Create Viral Content That Drives Sales",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80",
  },
  {
    id: 3,
    date: "31 December, 2025",
    title: "How AI Is Changing The Future Of Online Shopping",
    image: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?q=80",
  },
];

export default function BlogSection() {
  return (
    <section className="blog-section">
      <div className="blog-container">

        {blogs.map((blog) => (
          <div className="blog-card" key={blog.id}>

            <div className="blog-img">
              <img src={blog.image} alt="" />
              <span className="blog-date">{blog.date}</span>
            </div>

            <div className="blog-content">
              <div className="blog-meta">
                <span>👤 By admin</span>
                <span>💬 Comments (05)</span>
              </div>

              <h3>{blog.title}</h3>

              <button className="read-btn">
                Read More →
              </button>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}


