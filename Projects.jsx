 import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "E-Pos System",
    description: "A modern point-of-sale web app built with React and FastAPI, integrated with M-Pesa payments.",
    tech: ["React", "FastAPI", "SQLite"],
    link: "#",
  },
  {
    title: "Smart Reader",
    description: "A Kotlin Android app that recommends books using the Open Library API.",
    tech: ["Kotlin", "Jetpack Compose", "Room"],
    link: "#",
  },
  {
    title: "QuickHire",
    description: "A developer job board with FastAPI backend and authentication.",
    tech: ["FastAPI", "React", "PostgreSQL"],
    link: "#",
  },
];

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">Projects</h2>
      <div className="projects-container">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-list">
              {project.tech.map((tech, i) => (
                <span key={i} className="tech-item">{tech}</span>
              ))}
            </div>
            <a href={project.link} className="btn primary" target="_blank" rel="noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
