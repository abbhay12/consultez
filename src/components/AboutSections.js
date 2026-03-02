import "./AboutSections.css";
import mainImg from "../assets/css/image/about-three-image.jpg";
import rotateImg from "../assets/css/image/about-three-info.png";


export default function AboutSection() {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* LEFT IMAGE AREA */}
        <div className="about-image-boxs">

          {/* rotating decoration */}
          <img src={rotateImg} alt="" className="about-rotate-img" />

          {/* main image */}
          <img src={mainImg} alt="about" className="about-main-img" />

         

        </div>

        {/* RIGHT CONTENT */}
        <div className="about-contents">

          <span className="about-badge">ABOUT US</span>

          <h2>
            We Provide Brilliant Idea <br />
            To Grow The <span>Consulting</span> <br />
            Agency <b>Your Sharp Brand</b>
          </h2>

          <p>
            Consumers today increasingly rely on digital channels to research
            products. We analyze brands and their offerings, engaging with them
            accordingly. Meanwhile, 51% of consumers...
          </p>

          <div className="about-stats">
            <div className="stat-circle">
              <h3>15+</h3>
              <span>Experience Team<br />Help you</span>
            </div>

            <div className="stat-circle">
              <h3>18M</h3>
              <span>We helped to get<br />companies</span>
            </div>
          </div>

          <div className="about-footer">
            <button className="about-btn">More About →</button>

            <div className="about-impact">
              <div className="avatars">
                <span></span><span></span><span></span><span></span>
              </div>
              <small>10M+ Impact Across the World.</small>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
