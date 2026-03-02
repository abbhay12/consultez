import "./HowItWorks.css";

export default function HowItWorks() {
  const steps = [
    {
      no: "01",
      title: "Strategic Growth",
      desc: "Your Source for Market Trends & Business Intelligence",
    },
    {
      no: "02",
      title: "Fuel Innovation",
      desc: "Sparking Innovation, Shaping Tomorrow successful",
    },
    {
      no: "03",
      title: "Financial Planning",
      desc: "Helping You Stay on Track with Accurate Estimates",
    },
    {
      no: "04",
      title: "Sustainable Success",
      desc: "Amazing Support with lot of demos to choose from top",
    },
  ];

  return (
    <section className="how-section">
      <span className="how-badge">HOW IT WORKS</span>

      <h2 className="how-title">
        Connect, Collaborate, & Create <br />
        Limitless Opportunities.
      </h2>

      <div className="how-box">
        {steps.map((item, index) => (
          <div className="how-card" key={index}>
            <span className="how-number">{item.no}</span>
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      <p className="how-footer">
        Embrace Innovation, Adapt Quickly, and Lead with Confidence.
        <a href="/"> Consult Now</a>
      </p>
    </section>
  );
}
