import "./Team.css";
import member1 from "../assets/css/image/team-image1.jpg";
import member2 from "../assets/css/image/team-image2.jpg";
import member3 from "../assets/css/image/team-image3.jpg";
import member4 from "../assets/css/image/team-image4.jpg";

const team = [
  { name: "Guy Hawkins", role: "Admin", img: member1 },
  { name: "Jacob Jones", role: "Manager", img: member2 },
  { name: "Kristin Watson", role: "Consultant", img: member3 },
  { name: "Bessie Cooper", role: "Founder", img: member4 },
];

export default function Team() {
  return (
    <section className="team-sections">
      <span className="team-badge">TOP CONSULTANT</span>
      <h2>
        Enhance Your Experience With <br /> Expert Consulting
      </h2>

      <div className="team-grids">
        {team.map((item, i) => (
          <div className="team-cards" key={i}>
            <div className="img-box">
              <img src={item.img} alt={item.name} />

              {/* Social icons (hidden by default) */}
              <div className="socials">
                <a>f</a>
                <a>in</a>
                <a>ig</a>
                <a>x</a>
              </div>

              <div className="plus-btn">+</div>
            </div>

            <div className="team-info">
              <h4>{item.name}</h4>
              <p>{item.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
