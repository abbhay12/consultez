import { useState } from "react";
import "./TestimonialTwo.css";

import mainImg from "../assets/css/image/testimonial-two-image.png";
import info1 from "../assets/css/image/testimonial-two-info1.png";
import info2 from "../assets/css/image/testimonial-two-info2.png";

const testimonials = [
  {
    name: "Ronald Richards",
    role: "CEO & Founder",
    text: "Ascend the mountain not to plant your flag, but to embrace the challenge, savour the journey, and marvel at the view. Climb to experience the world, not for the world to notice you. This is why they stand out with exceptional",
  },
  {
    name: "Leslie Alexander",
    role: "Web Designer",
    text: "Climb to experience the world, not for the world to notice you. This is why they stand out with exceptional performance and dedication.",
  },
  {
    name: "Dianne Russell",
    role: "Junior Manager",
    text: "Embrace the challenge, savour the journey, and marvel at the view. Excellence comes from consistency and passion.",
  },
];

export default function TestimonialTwo() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  const next = () => setIndex((index + 1) % testimonials.length);
  const prev = () =>
    setIndex((index - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="testimonial-two">
      <div className="testimonial-wrapper">

        {/* LEFT IMAGE SIDE */}
        <div className="testimonial-left">
          <div className="green-circle"></div>

          <img src={mainImg} className="main-person" alt="person" />
          <img src={info1} className="float-card revenue" alt="revenue" />
          <img src={info2} className="float-card invoice" alt="invoice" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="testimonial-right">

          <div className="trustpilot">
            ⭐ Trustpilot
          </div>

          <p className="testimonial-text">{t.text}</p>

          <div className="divider"></div>

          <div className="author">
            <div>
              <h4>{t.name}</h4>
              <span>{t.role}</span>
            </div>

            <div className="stars">★★★★★</div>
          </div>

          <div className="nav-btns">
            <button onClick={prev}>‹</button>
            <button onClick={next}>›</button>
          </div>

        </div>
      </div>
    </section>
  );
}
