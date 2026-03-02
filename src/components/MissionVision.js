import { useState } from "react";
import "./MissionVision.css";
import img from "..//assets/css/image/choose-image1.jpg";


export default function MissionVision() {
  const [tab, setTab] = useState("about");

  return (
    <section className="mv-section">
      <div className="mv-container">

        {/* LEFT */}
        <div className="mv-left">
          <span className="mv-badge">MISSION & VISION</span>

          <h2>
            We Handle Complexities, <br />
            So You Can Drive Growth <br />
            And Success.
          </h2>

          <div className="mv-tabs">
            <button
              className={tab === "about" ? "active" : ""}
              onClick={() => setTab("about")}
            >
              About Us
            </button>
            <button
              className={tab === "mission" ? "active" : ""}
              onClick={() => setTab("mission")}
            >
              Our Mission
            </button>
            <button
              className={tab === "vision" ? "active" : ""}
              onClick={() => setTab("vision")}
            >
              Our Vision
            </button>
          </div>

          <div className="mv-content">
            {tab === "about" && (
              <>
                <p>
                  At vero eos accusamus dignissimos ducimus blanditiis
                  volupta delenite atque corrupti quos dolores et quas
                  molestias excepturi occaecati.
                </p>

                <ul>
                  <li>Optimized Sprint Planning</li>
                  <li>Continuous Improvement</li>
                  <li>Incremental Delivery Approach</li>
                  <li>Delivering Innovative</li>
                </ul>
              </>
            )}

            {tab === "mission" && <p>Our mission is to deliver scalable business solutions.</p>}
            {tab === "vision" && <p>Our vision is innovation driven growth worldwide.</p>}
          </div>

          <button className="mv-btn">Discover More</button>
        </div>

        {/* RIGHT */}
        <div className="mv-right">

          {/* IMAGE (replace src later) */}
          <img
            src={img}

            alt=""
            className="mv-image"
          />

          {/* STATS CARD */}
          <div className="mv-stats">
            <div className="stat">
              <strong>95%</strong>
              <span>Project Done</span>
            </div>
            <div className="stat">
              <strong>50%</strong>
              <span>Complete Project</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
