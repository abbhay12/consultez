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
          <span className="active">About Us</span>
        </div>

        <h1>About Us</h1>
      </div>
    </section>
  );
}
