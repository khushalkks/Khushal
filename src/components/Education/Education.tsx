import React from "react";
import { EDUCATION } from "../../data/portfolioData";
import { useScrollActive } from "../../hooks/useScrollActive";
import "./Education.css";

export default function Education() {
  const revealRef = useScrollActive();

  return (
    <section className="section scroll-reveal" id="education" ref={revealRef}>
      <div className="sec-hd">
        <span className="sec-t">Education</span>
        <div className="sec-line" />
        <span className="sec-n">04</span>
      </div>
      
      <div className="education-grid">
        {EDUCATION.map((edu) => (
          <div className="education-card" key={edu.institution}>
            <div className="education-badge">Academic</div>
            <div className="education-header">
              <h3 className="education-degree">{edu.degree}</h3>
              <span className="education-period">{edu.period}</span>
            </div>
            <p className="education-institution">{edu.institution}</p>
            <div className="education-grade-wrap">
              <span className="education-grade-label">Result:</span>
              <span className="education-grade-val">{edu.gpaOrPercent}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
