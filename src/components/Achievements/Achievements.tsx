import React from "react";
import { ACHIEVEMENTS } from "../../data/portfolioData";
import { useScrollActive } from "../../hooks/useScrollActive";
import { ExternalIcon } from "../Icons";
import "./Achievements.css";

export default function Achievements() {
  const revealRef = useScrollActive();

  return (
    <section className="section scroll-reveal" id="achievements" ref={revealRef}>
      <div className="sec-hd">
        <span className="sec-t">Achievements</span>
        <div className="sec-line" />
        <span className="sec-n">05</span>
      </div>
      
      <div className="achievements-grid">
        {ACHIEVEMENTS.map((ach) => (
          <div className="achievement-card" key={ach.title}>
            <div className="achievement-icon-wrap">
              <span className="achievement-star-dot" />
            </div>
            <h3 className="achievement-title">{ach.title}</h3>
            <p className="achievement-desc">{ach.desc}</p>
            {ach.linkUrl && ach.linkText && (
              <a 
                href={ach.linkUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="achievement-link"
              >
                {ach.linkText} <ExternalIcon />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
