import "../styles/contact.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin, FaLock } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-title">
        <h2>Get In Touch</h2>
        <div className="underline"></div>
      </div>

      <div className="contact-container">
        {/*  Contact Information */}
        <div className="contact-info">
          <h3>Let's Connect</h3>
          <p>
            I am currently open to graduate software engineering roles, full-stack development opportunities, and technical projects. Feel free to reach out via email or phone!
          </p>

          <div className="info-details">
            <div className="info-item">
              <FaMapMarkerAlt className="info-icon" />
              <div>
                <h4>Location</h4>
                <p>Johannesburg, Gauteng, South Africa</p>
              </div>
            </div>

            <div className="info-item">
              <FaPhoneAlt className="info-icon" />
              <div>
                <h4>Phone</h4>
                <a href="tel:0762686348">076 268 6348</a>
              </div>
            </div>

            <div className="info-item">
              <FaEnvelope className="info-icon" />
              <div>
                <h4>Email</h4>
                <a href="mailto:mthobisimkhwanazi3834@gmail.com">mthobisimkhwanazi3834@gmail.com</a>
              </div>
            </div>
          </div>

          <div className="repo-note">
            <FaLock className="lock-icon" />
            <p>
              <strong>Note:</strong> Some academic project repositories are kept private to comply with university coursework requirements. Access can be provided upon request.
            </p>
          </div>
        </div>

        {/* Right Side: Quick Action Links */}
        <div className="contact-links-card">
          <h3>Find Me Online</h3>
          <div className="social-links-list">
            <a 
              href="https://github.com/Mthobisi219" 
              target="_blank" 
              rel="noreferrer" 
              className="social-btn github"
            >
              <FaGithub /> GitHub Profile
            </a>

            <a 
              href="https://linkedin.com/in/mthobisi-mandla-mkhwanazi" 
              target="_blank" 
              rel="noreferrer" 
              className="social-btn linkedin"
            >
              <FaLinkedin /> LinkedIn Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;