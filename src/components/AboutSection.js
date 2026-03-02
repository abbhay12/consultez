import aboutImg1 from "../assets/css/image/about-image1.jpg";
import aboutImg2 from "../assets/css/image/about-image2.jpg";
import "./AboutSection.css";

export default function AboutSection() {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* LEFT IMAGES */}
        <div className="about-images">
  <div className="about-image-box">

    <div className="img-main">
      <img src={aboutImg1} alt="about" />
    </div>

    <div className="img-small">
      <img src={aboutImg2} alt="about" />
    </div>

    <div >
      <p></p>
      <div>
        
      </div>
    </div>

  </div>
</div>

        {/* RIGHT CONTENT */}
        <div className="about-content">

          <span className="badge">ABOUT US</span>
          <h2>The Journey Behind Our Business Success</h2>

          <p className="desc">
            Consultez is the go-to hub for early adopters and innovation enthusiasts,
            offering cutting-edge technology.
          </p>

          <div className="feature">
            <strong>Creative Solutions</strong>
            <p>Efficient IT solutions have become more critical in modern business.</p>
          </div>

          <div className="feature">
            <strong>Actionable Solutions</strong>
            <p>Innovation is the key to staying ahead in a changing world.</p>
          </div>

          <div className="progress">
            <span>Business Success</span>
            <div className="bar">
              <div className="fill"></div>
            </div>
          </div>

          <div className="about-footer">
            <button>Find Services</button>

            <div className="founder">
              <div className="avatar"></div>
              <div>
                <strong>Michel Devid</strong>
                <p>Founder</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
