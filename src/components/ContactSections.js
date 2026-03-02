import "./ContactSections.css";

export default function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-container">

        {/* TOP TITLES */}
        <div className="contact-head left">
          <h2>Get In Touch</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit mattis
            faucibus odio feugiat arcu dolor.
          </p>
        </div>

        <div className="contact-head right">
          <h2>Fill Up The Form</h2>
          <p>
            Your email address will not be published.
            Required fields are marked *
          </p>
        </div>

        {/* MAP */}
        <div className="map-box">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.279914504!2d-74.2598659374286!3d40.69767006301202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20USA!5e0!3m2!1sen!2sin!4v1706950000000"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>

        {/* FORM */}
        <div className="form-box">
          <form>
            <div className="input-group">
              <span>👤</span>
              <input type="text" placeholder="Your Name*" />
            </div>

            <div className="input-group">
              <span>✉️</span>
              <input type="email" placeholder="Email Address*" />
            </div>

            <div className="input-group textarea">
              <span>✏️</span>
              <textarea placeholder="Enter Your Messege here"></textarea>
            </div>

            <button type="submit">➜ Get In Touch</button>
          </form>
        </div>

      </div>
    </section>
  );
}
