// TestimonialSlider.jsx
import { useState } from "react";
import "./testimonial.css";
import img1 from "../assets/css/image/testimonial-image1.jpg";
import img2 from "../assets/css/image/testimonial-image2.jpg";


const testimonials = [
  {
    name: "Dianne Russell",
    role: "CEO & Founder",
    image: img1,
    text: "Ascend the mountain not to plant your flag, but to embrace the challenge, savour the journey, and marvel at the view. Climb to experience the world, not for the world to notice you. This is why they stand out with exceptional.",
  },
  {
    name: "Jacob Jones",
    role: "Business Owner",
    image: img2,
    text: "Ascend the mountain not to plant your flag, but to embrace the challenge, savour the journey, and marvel at the view. Climb to experience the world, not for the world to notice you. This is why they stand out with exceptional.",
  },
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((index - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((index + 1) % testimonials.length);

  const t = testimonials[index];

  return (
    <section className="testimonial-section">
      <div className="testimonial-card">
        <div className="testimonial-left">
          <div className="avatar-wrapper">
            <img src={t.image} alt={t.name} />
            <span className="quote-badge">❝</span>
          </div>

          <div className="stars">★★★★★</div>
        </div>

        <div className="testimonial-right">
          <p className="testimonial-text">{t.text}</p>

          <h4>
            {t.name} <span>/ {t.role}</span>
          </h4>

          <div className="nav-buttons">
            <button onClick={prev}>←</button>
            <button onClick={next}>→</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Usage:

1. Place images in public folder:
   public/t1.jpg
   public/t2.jpg

2. Import:
   import TestimonialSlider from './TestimonialSlider';
   import './testimonial.css';

3. Use:
   <TestimonialSlider />
*/
