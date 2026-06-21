import React from "react";
import { PROFILE } from "../../data/portfolioData";
import { useScrollActive } from "../../hooks/useScrollActive";
import { GitHubIcon, LinkedInIcon, EmailIcon, LeetCodeIcon } from "../Icons";
import "./Contact.css";

export default function Contact() {
  const revealRef = useScrollActive();

  return (
    <section className="section contact-section scroll-reveal" id="contact" ref={revealRef}>
      <div className="sec-hd">
        <span className="sec-t">Contact</span>
        <div className="sec-line" />
        <span className="sec-n">06</span>
      </div>

      <div className="contact-box">
        <h2 className="contact-title">
          Let&apos;s build something <br />
          <span className="contact-glow-text">extraordinary.</span>
        </h2>

        <p className="contact-subtitle">
          Open to internships, collaborations &amp; full-time developer roles.<br />
          I will reply within 24 hours.
        </p>

        <div className="contact-actions">
          <a href={`mailto:${PROFILE.links.email}`} className="contact-btn-primary">
            <EmailIcon /> {PROFILE.links.email}
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="contact-btn-secondary"
          >
            <LinkedInIcon /> LinkedIn
          </a>
          <a
            href={PROFILE.links.leetcode}
            target="_blank"
            rel="noreferrer"
            className="contact-btn-secondary"
          >
            <LeetCodeIcon /> LeetCode
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="contact-btn-secondary"
          >
            <GitHubIcon /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
