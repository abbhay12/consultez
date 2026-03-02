import "./ProcessSection.css";
import costImg from "../assets/css/image/image1.jpg";
import expenseImg from "../assets/css/image/image2.jpg";

export default function ProcessSection() {
  return (
    <section className="process-section">
      <span className="process-badge">PROCESS</span>

      <h2 className="process-title">
        Ensure The Success Of <br /> Your Business Venture.
      </h2>

      <div className="process-tabs">
        <div className="tab active">Business Analysis <span>01</span></div>
        <div className="tab">Business Strategy <span>02</span></div>
        <div className="tab">Final Execution <span>03</span></div>
      </div>

      <div className="process-content">
        <div className="process-left">
          <h3>Essential Features for Time Management</h3>

          <p>
            Sed ut perspiciatis unde omnis iste natus voluptatem accusantium
            doloremque laudantium totamto aperiame eaque ipsa quae ab illo
            inventore veritatis.
          </p>

          <ul>
            <li>✔ Optimized Sprint Planning</li>
            <li>✔ Incremental Delivery Approach</li>
            <li>✔ Continuous Improvement</li>
            <li>✔ Delivering Innovative</li>
          </ul>
        </div>

        <div className="process-right">
          <div className="image-wrapper">
            <img src={costImg} className="cost-img" alt="Project Cost" />
            <img src={expenseImg} className="expense-img" alt="Expenses" />
          </div>
        </div>
      </div>
    </section>
  );
}
