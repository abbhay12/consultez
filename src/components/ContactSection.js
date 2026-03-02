import "./ContactSection.css";
import personImg from "../assets/css/image/contact-image.png"; // your right-side image

export default function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-container">

        {/* LEFT CONTENT */}
        <div className="contact-left">
          <span className="contact-badge">CONTACT US</span>

          <h2>Let's Work Together</h2>

          <p>
            We condemn with rightful anger and, like those who have been misled
            and corrupted by allurements.
          </p>

          <div className="contact-info">
            <div className="info-box">
              <div className="info-icon">📞</div>
              <div>
                <small>Call For Inquiry</small>
                <strong>+00 (002) 896 22</strong>
              </div>
            </div>

            <div className="info-box">
              <div className="info-icon">✉️</div>
              <div>
                <small>Send Us Email</small>
                <strong>theme@gmail.com</strong>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-right">
          <div className="contact-form-box">
            <h3>Need Help For Project!</h3>
            <p>let's collaborate and create something amazing together!</p>

            <form>
              <div className="form-row">
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Email Address" />
              </div>

              <select>
                <option>UI/UX Design</option>
                <option>Web Developer</option>
                <option>Marketing Manager</option>
                <option>Web Designer</option>
                <option>Financial Advice</option>
              </select>

              <textarea placeholder="Write a Message"></textarea>

              <button type="submit">Send Message Us →</button>
            </form>
          </div>

          <img src={personImg} alt="person" className="contact-person" />
        </div>

      </div>
    </section>
  );
}
