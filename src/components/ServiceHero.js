import "./ServiceHero.css";
import heroBg from "../assets/css/image/page-title-bg1.jpg";


export default function ServiceHero() {
  return (
    <section
      className="service-hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Dark gradient */}
      <div className="hero-gradient"></div>

      {/* Grid overlay */}
      <div className="hero-grid"></div>

      <div className="service-hero-content">
        <h1>Service Grid</h1>

        <p className="breadcrumb">
          Home <span>›</span> Service Grid
        </p>
      </div>
    </section>
  );
}

