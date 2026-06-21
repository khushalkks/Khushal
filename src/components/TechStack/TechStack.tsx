import React from "react";
import { TECH_GROUPS } from "../../data/portfolioData";
import { useScrollActive } from "../../hooks/useScrollActive";
import "./TechStack.css";

export default function TechStack() {
  const revealRef = useScrollActive();

  return (
    <section className="section scroll-reveal" id="stack" ref={revealRef}>
      <div className="sec-hd">
        <span className="sec-t">Tech Stack</span>
        <div className="sec-line" />
        <span className="sec-n">01</span>
      </div>
      
      <div className="tech-grid">
        {TECH_GROUPS.map((group) => (
          <div 
            className="tech-card" 
            key={group.cat}
            style={{ "--accent-color": group.color } as React.CSSProperties}
          >
            <div className="tech-card-header">
              <div className="tech-card-dot" />
              <span className="tech-card-title">{group.cat}</span>
            </div>
            <div className="tech-tags">
              {group.items.map((tech) => (
                <span className="tech-tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
