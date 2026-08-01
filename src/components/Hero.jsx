import "../styles/hero.css";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";


import profileImg from "../assets/Mthobisi.jpeg";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <h3>Hello, I'm</h3>

        <h1>Mthobisi Mandlenkosi Mkhwanazi</h1>

        <h2>Software Developer</h2>

        <p>
          Final-year BSc Information Technology student passionate about
          building modern web and mobile applications using Java, Spring Boot,
          React, Flutter, and MySQL.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
            View Projects
          </a>

          {/*My CV attached here*/}
          <a 
            href="/CV.pdf" 
            download="Mthobisi_Mandlenkosi_Mkhwanazi_CV.pdf" 
            className="btn-secondary"
            style={{ textDecoration: 'none' }}
          >
            <FaDownload /> Download CV
          </a>
        </div>

        <div className="socials">
          <a href="https://github.com/Mthobisi219" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="https://linkedin.com/in/mthobisi-mandla-mkhwanazi" target="_blank" rel="noreferrer"><FaLinkedin /></a>
        </div>

      </div>

      <div className="hero-image">
        <img
          src={profileImg}
          alt="Mthobisi Mkhwanazi"
        />
      </div>

    </section>
  );
}

export default Hero;