import "./AboutHero.css";
import heroImg from "../assets/css/image/page-title-bg.jpg";

export default function AboutHero() {
  return (
    <section
      className="about-hero"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="about-overlay"></div>

      {/* grid pattern overlay */}
      <div className="about-grid"></div>

      <div className="about-content">
        <div className="breadcrumb">
          <span>Home</span>
          <span className="dot">›</span>
          <span className="active">Contact Us</span>
        </div>

        <h1>Contact Us</h1>
      </div>
    </section>
  );
}