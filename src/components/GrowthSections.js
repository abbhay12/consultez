import "./GrowthSections.css";

export default function GrowthSection() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="growth-hero">
        <div className="overlay"></div>

        <div className="hero-content">
          <span className="hero-badge">GROWTH RATE</span>

          <h1>
            Building Connections For Grow <br />
            Limitless Opportunities.
          </h1>

          <button className="hero-btn">Discover More</button>

          <div className="progress-row">
            <ProgressCircle percent="90" title="Scalable Solutions" />
            <ProgressCircle percent="95" title="Automation Features" />
            <ProgressCircle percent="75" title="24/7 Support" />
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="growth-stats">
        <div className="stats-left">
          <h2>
            We Help Real <br /> People Do More <br /> Business Plan
          </h2>
        </div>

        <div className="stats-box">
          <StatItem value="90%" label="Clients Satisfactions" />
          <StatItem value="40%" label="Decrease Expense" />
          <StatItem value="7M" label="Money Flow Users" />
        </div>
      </section>
    </>
  );
}

function ProgressCircle({ percent, title }) {
  return (
    <div className="progress-card">
      <div className="circle">
        <span>{percent}%</span>
      </div>
      <h4>{title}</h4>
      <p>End to end fiber optic cable connectivity for stable</p>
    </div>
  );
}

function StatItem({ value, label }) {
  return (
    <div className="stat-item">
      <div className="wave">~~~</div>
      <h3>{value}</h3>
      <p>{label}</p>
    </div>
  );
}
