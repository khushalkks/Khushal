import React from "react";
import { QUICK_STATS } from "../../data/portfolioData";
import "./QuickStats.css";

export default function QuickStats() {
  return (
    <div className="stats-card">
      <div className="stats-header">
        <span className="stats-dot" />
        <span className="stats-label">Quick Analytics</span>
      </div>
      <div className="stats-grid">
        {QUICK_STATS.map((stat, index) => (
          <div className="stats-row" key={stat.label}>
            <div className="stats-num-wrap">
              <span className="stats-num">{stat.value}</span>
              <div className="stats-progress-glow" style={{ '--idx': index } as React.CSSProperties} />
            </div>
            <span className="stats-lbl">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
