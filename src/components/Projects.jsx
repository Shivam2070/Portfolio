import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import projects from "../data/projects";
import "./Projects.css";

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="projects-inner">
        <p className="projects-tag">03 // MY WORK</p>
        <h2 className="projects-title">PROJECTS</h2>

        <div className="projects-grid">
          {projects.map((p) => (
            <article className="project-card" key={p.title}>
              <img src={p.image} alt={p.title} className="project-img" />

              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>

                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="project-links">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer">
                      <FaExternalLinkAlt /> Live
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer">
                      <FaGithub /> Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;