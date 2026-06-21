import React from "react";
import { EXPERIENCES } from "../../data/portfolioData";
import { useScrollActive } from "../../hooks/useScrollActive";
import { ExternalIcon } from "../Icons";
import "./Experience.css";

export default function Experience() {
  const revealRef = useScrollActive();

  return (
    <section className="section scroll-reveal" id="experience" ref={revealRef}>
      <div className="sec-hd">
        <span className="sec-t">Work Experience</span>
        <div className="sec-line" />
        <span className="sec-n">03</span>
      </div>
      
      <div className="experience-timeline">
        <div className="timeline-track" />
        {EXPERIENCES.map((exp, index) => (
          <div className="timeline-item" key={exp.company}>
            <div className="timeline-dot-container">
              <div className="timeline-dot" />
              <div className="timeline-dot-pulse" />
            </div>
            
            <div className="timeline-content">
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-role">{exp.role}</h3>
                  <span className="timeline-company">{exp.company}</span>
                </div>
                <span className="timeline-period">{exp.period}</span>
              </div>
              
              <ul className="timeline-bullets">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="timeline-bullet">
                    {bullet}
                  </li>
                ))}
              </ul>
              
              {exp.link && (
                <a 
                  href={exp.link.url} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="timeline-link"
                >
                  {exp.link.text} <ExternalIcon />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
