import { useState } from "react";
import "../styles/projects.css";
import { FaGithub, FaExternalLinkAlt, FaFolder, FaGraduationCap, FaCode } from "react-icons/fa";

function Projects() {
  const [filter, setFilter] = useState("all");

  const projectsData = [
    {
      id: 1,
      title: "Portfolio Website",
      category: "personal",
      description: "Modern, responsive developer portfolio engineered with React, Vite, and Framer Motion to showcase software engineering projects and technical stack.",
      technologies: ["React", "Vite", "CSS3", "Framer Motion"],
      github: "https://github.com",
      live: "#"
    },
    {
      id: 2,
      title: "Soccer Management System",
      category: "academic",
      status: "In Progress",
      description: "Full-stack platform designed with layered architecture and RESTful APIs in Spring Boot. Integrates MySQL for data management and features a cross-platform mobile app interface built in Flutter.",
      technologies: ["Spring Boot", "Flutter", "MySQL", "REST APIs"],
      github: "https://github.com",
      live: ""
    },
    {
      id: 3,
      title: "Plant Disease Detection System",
      category: "academic",
      description: "Algorithmic application classifying plant leaves (healthy, rust, blight). Features graph traversal, Minimum Spanning Tree (MST), Heap prioritization, and K-Nearest Neighbours (KNN) for disease classification.",
      technologies: ["Java", "Data Structures", "KNN", "Algorithms"],
      github: "https://github.com",
      live: ""
    },
    {
      id: 4,
      title: "Java OOP Banking System",
      category: "personal",
      description: "Console-based banking platform built to demonstrate core OOP concepts (Encapsulation, Inheritance, Polymorphism, Abstraction). Supports deposits, transfers, interest calculation, and loan applications.",
      technologies: ["Java", "OOP", "Git", "Eclipse"],
      github: "https://github.com",
      live: ""
    }
  ];

  const filteredProjects = filter === "all" 
    ? projectsData 
    : projectsData.filter(project => project.category === filter);

  return (
    <section className="projects" id="projects">
      <div className="projects-title">
        <h2>Featured Projects</h2>
        <div className="underline"></div>
      </div>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        <button 
          className={filter === "all" ? "active" : ""} 
          onClick={() => setFilter("all")}
        >
          All Projects
        </button>
        <button 
          className={filter === "personal" ? "active" : ""} 
          onClick={() => setFilter("personal")}
        >
          <FaCode /> Personal
        </button>
        <button 
          className={filter === "academic" ? "active" : ""} 
          onClick={() => setFilter("academic")}
        >
          <FaGraduationCap /> Academic
        </button>
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="card-top">
              <FaFolder className="folder-icon" />
              <div className="card-links">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" title="View Source Code">
                    <FaGithub />
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" title="Live Demo">
                    <FaExternalLinkAlt />
                  </a>
                )}
              </div>
            </div>

            <div className="card-body">
              <div className="badge-container">
                <span className={`badge ${project.category}`}>
                  {project.category === "academic" ? "Academic Project" : "Personal Project"}
                </span>
                {project.status && (
                  <span className="badge status">{project.status}</span>
                )}
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>

            <div className="card-tech">
              {project.technologies.map((tech, idx) => (
                <span key={idx}>{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;