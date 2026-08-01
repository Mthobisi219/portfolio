import "../styles/skills.css";
import { 
  FaJava, 
  FaReact, 
  FaDocker, 
  FaGitAlt, 
  FaDatabase 
} from "react-icons/fa";
import { 
  SiSpringboot, 
  SiMysql, 
  SiFlutter, 
  SiJavascript, 
  SiTailwindcss 
} from "react-icons/si";

function Skills() {
  const skillsData = [
    { name: "Java", icon: <FaJava className="skill-icon java" /> },
    { name: "Spring Boot", icon: <SiSpringboot className="skill-icon spring" /> },
    { name: "MySQL", icon: <SiMysql className="skill-icon mysql" /> },
    { name: "React", icon: <FaReact className="skill-icon react" /> },
    { name: "JavaScript", icon: <SiJavascript className="skill-icon js" /> },
    { name: "Flutter", icon: <SiFlutter className="skill-icon flutter" /> },
    { name: "Docker", icon: <FaDocker className="skill-icon docker" /> },
    { name: "Git & GitHub", icon: <FaGitAlt className="skill-icon git" /> },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-title">
        <h2>Technical Skills</h2>
        <div className="underline"></div>
      </div>

      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="icon-wrapper">{skill.icon}</div>
            <h4>{skill.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;