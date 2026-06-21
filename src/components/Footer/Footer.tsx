import React from "react";
import { PROFILE } from "../../data/portfolioData";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="footer-wrap">
        <span className="footer-text">
          &copy; {currentYear} {PROFILE.name} {PROFILE.lastName}
        </span>
        <span className="footer-text stack-badge">
          React &bull; TypeScript &bull; Vanilla CSS
        </span>
      </div>
    </footer>
  );
}
