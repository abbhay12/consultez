import { useState } from "react";
import "./FAQ.css";
import faqImg from "../assets/css/image/faq-image1.jpg"; // put your image here

const faqs = [
  {
    q: "How Can Business Consulting Benefit My Company?",
    a: "Business consulting helps improve operations, reduce costs, and identify growth opportunities using proven strategies."
  },
  {
    q: "What Are the Costs of Your Consulting Services?",
    a: "It is widely recognized that a reader's attention can be diverted by the content layout of a page. Many desktop publishing software and website editors now use Lorem Ipsum as their default placeholder text."
  },
  {
    q: "How Do You Measure the Success of a Project?",
    a: "We measure success using KPIs, ROI, and client satisfaction metrics."
  },
  {
    q: "Do You Provide Remote Consulting Services?",
    a: "Yes, we provide full remote consulting worldwide."
  },
  {
    q: "What Industries Do You Specialize In?",
    a: "Technology, finance, healthcare, e-commerce, and startups."
  }
];

export default function FAQ() {
  const [active, setActive] = useState(1);

  return (
    <section className="faq-section">
      <div className="faq-container">

        {/* LEFT IMAGE */}
        <div className="faq-image">
          <img src={faqImg} alt="FAQ" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="faq-content">

          <span className="faq-badge">FAQ'S</span>
          <h2>Frequently Asked <br /> Questions</h2>

          <p className="faq-text">
            Consultez is the hub for early adopters and innovation enthusiasts,
            offering vibrant, imaginative technology before it becomes mainstream.
          </p>

          <button className="faq-btn">Get A Quote</button>

          <div className="faq-list">
            {faqs.map((item, index) => (
              <div
                key={index}
                className={`faq-item ${active === index ? "active" : ""}`}
                onClick={() => setActive(index)}
              >
                <div className="faq-question">
                  {item.q}
                  <span>{active === index ? "−" : "+"}</span>
                </div>

                <div className="faq-answer">
                  {item.a}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
