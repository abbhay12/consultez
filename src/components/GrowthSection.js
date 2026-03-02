import "./GrowthSection.css";

export default function PerformanceSection() {
  return (
    <section className="perf-section">
      <div className="perf-overlay"></div>

      <div className="perf-container">

        <div className="perf-left">
          <span className="perf-badge">GROWTH RATE</span>

          <h2>
            Building Connections For Grow <br />
            Limitless Opportunities.
          </h2>
        </div>

        <div className="perf-right">
          <button className="perf-btn">Discover More</button>
        </div>

        <div className="perf-stats">

          <ProgressCard percent={90} title="Scalable Solutions" />
          <ProgressCard percent={95} title="Automation Features" />
          <ProgressCard percent={75} title="24/7 Support" />

        </div>

      </div>
    </section>
  );
}

function ProgressCard({ percent, title }) {
  return (
    <div className="perf-card">
      <div
        className="perf-circle"
        style={{ "--percent": percent }}
      >
        <span>{percent}%</span>
      </div>
      <h4>{title}</h4>
      <p>End to end fiber optic cable connectivity for stable</p>
    </div>
  );
}
