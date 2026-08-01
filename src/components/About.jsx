import "../styles/about.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-title">
        <h2>About Me</h2>
        <div className="underline"></div>
      </div>

      <div className="about-container">
        <div className="about-text">
          <h3>Passionate Software Developer & IT Student</h3>
          <p>
            I am a final-year BSc Information Technology student driven by a deep 
            interest in full-stack software development, system design, and mobile application engineering.
          </p>
          <p>
            My experience spans building complete applications from backend architecture 
            using <strong>Java Spring Boot</strong> and <strong>MySQL</strong> to crafting responsive user 
            interfaces with <strong>React</strong> and cross-platform apps with <strong>Flutter</strong>. 
            I thrive on tackling complex logic, writing clean code, and turning ideas into functional software.
          </p>

          <div className="about-cards">
            <div className="card">
              <h4>Education</h4>
              <p>BSc in Information Technology</p>
            </div>
            <div className="card">
              <h4>Focus</h4>
              <p>Full-Stack & Mobile Development</p>
            </div>
            <div className="card">
              <h4>Experience</h4>
              <p>Hands-on Systems & Team Projects</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;