import React from "react";
import { PROJECTS } from "../../data/portfolioData";
import { useScrollActive } from "../../hooks/useScrollActive";
import { GitHubIcon, ExternalIcon } from "../Icons";
import "./Projects.css";

export default function Projects() {
  const revealRef = useScrollActive();

  return (
    <section className="section scroll-reveal" id="projects" ref={revealRef}>
      <div className="sec-hd">
        <span className="sec-t">Featured Projects</span>
        <div className="sec-line" />
        <span className="sec-n">02</span>
      </div>
      
      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <div 
            className="project-card" 
            key={project.name}
            style={{ "--p-gradient": project.gradient } as React.CSSProperties}
          >
            <div className="project-header">
              <div>
                <h3 className="project-title">{project.name}</h3>
                <span 
                  className="project-tag"
                  style={{
                    color: project.tagColor,
                    borderColor: `${project.tagColor}33`,
                    background: `${project.tagColor}11`,
                  }}
                >
                  {project.tag}
                </span>
              </div>
            </div>

            <p className="project-desc">{project.desc}</p>
            
            <ul className="project-bullets">
              {project.bullets.map((bullet, idx) => (
                <li key={idx} className="project-bullet">
                  <span className="bullet-indicator" style={{ background: project.tagColor }} />
                  <span className="bullet-text">{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="project-footer">
              <div className="project-tech-list">
                {project.tech.map((t) => (
                  <span className="tech-badge" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <div className="project-links">
                {project.code && (
                  <a 
                    href={project.code} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="project-link-btn"
                  >
                    <GitHubIcon /> Code
                  </a>
                )}
                {project.live && (
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="project-link-btn primary-link"
                  >
                    <ExternalIcon /> Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
