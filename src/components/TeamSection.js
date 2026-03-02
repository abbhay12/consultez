import "./TeamSection.css";

import team1 from "../assets/css/image/team-three-image1.jpg";
import team2 from "../assets/css/image/team-three-image2.jpg";
import team3 from "../assets/css/image/team-three-image3.jpg";
import team4 from "../assets/css/image/team-three-image4.jpg";

const teamData = [
  { name: "Ronald Richards", role: "CEO & Founder", img: team1 },
  { name: "Marvin McKinney", role: "Senior Manager", img: team2 },
  { name: "Kathryn Murphy", role: "Web Designer", img: team3 },
  { name: "Dianne Russell", role: "Junior Manager", img: team4 },
];

export default function TeamSection() {
  return (
    <section className="team-section">
      <div className="team-header">
        <span className="team-badge">TEAM MEMBER</span>
        <h2>The Visionaries Driving <br /> Our Success</h2>

        <button className="team-btn">Get Started →</button>
      </div>

      <div className="team-grid">
        {teamData.map((item, index) => (
          <div className="team-card" key={index}>
            <div className="team-img-box">
              <img src={item.img} alt={item.name} />

              {/* Hover Icons */}
              <div className="team-overlay">
                <div className="socials">
                  <span>f</span>
                  <span>x</span>
                  <span>in</span>
                  <span>o</span>
                </div>
              </div>
            </div>

            <h4>{item.name}</h4>
            <p>{item.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
