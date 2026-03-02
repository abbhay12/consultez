import "./CaseStudyHero.css";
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
        <h1>Case Study</h1>

        <p className="breadcrumb">
          Home <span>›</span> Case Study
        </p>
      </div>
    </section>
  );
}

