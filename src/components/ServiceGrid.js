import "./ServiceGrid.css";

const services = [
  { title: "Business Planning", icon: "👥" },
  { title: "Marketing & Branding", icon: "📣" },
  { title: "Sales Consulting", icon: "📊" },
  { title: "Financial Consulting", icon: "💰" },
  { title: "Human Resources", icon: "⚙️" },
  { title: "Market research", icon: "📢" },
];

export default function ServicesGrid() {
  return (
    <section className="sg-section">
      <div className="sg-container">
        {services.map((item, i) => (
          <div className="sg-card" key={i} tabIndex="0">
            <div className="sg-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>
              Lorem ipsum is simply is design iony is text Lorem ipsum is simply
              is our busi designer Lorem is ipsum is
            </p>
            <button>Learn More</button>
          </div>
        ))}
      </div>
    </section>
  );
}
