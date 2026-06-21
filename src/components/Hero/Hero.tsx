import React from "react";
import { PROFILE } from "../../data/portfolioData";
import { useTypewriter } from "../../hooks/useTypewriter";
import { GitHubIcon, LinkedInIcon, EmailIcon, ResumeIcon, LeetCodeIcon } from "../Icons";
import QuickStats from "../QuickStats/QuickStats";
import "./Hero.css";

export default function Hero() {
  const roleText = useTypewriter(PROFILE.roles);

  return (
    <section className="hero-container">
      <div className="hero-content">
        <div className="hero-text-side fade-in-up">
          <div className="hero-eyebrow">
            <span className="pulse-dot" />
            Available for Opportunities
          </div>
          <h1 className="hero-title">
            {PROFILE.name} <br />
            <span className="gradient-text">{PROFILE.lastName}</span>
          </h1>
          <p className="hero-subtitle">
            {roleText}
            <span className="typewriter-cursor" />
          </p>
          <p className="hero-bio">{PROFILE.bio}</p>
          
          <div className="hero-ctas">
            <a 
              href={PROFILE.links.resume} 
              target="_blank" 
              rel="noreferrer" 
              className="btn-primary"
            >
              <ResumeIcon /> Resume
            </a>
            <a href="#projects" className="btn-secondary">
              View Projects
            </a>
          </div>

          <div className="hero-socials">
            <a 
              href={PROFILE.links.github} 
              target="_blank" 
              rel="noreferrer" 
              className="social-pill"
            >
              <GitHubIcon /> GitHub
            </a>
            <a 
              href={PROFILE.links.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="social-pill"
            >
              <LinkedInIcon /> LinkedIn
            </a>
            <a 
              href={PROFILE.links.leetcode} 
              target="_blank" 
              rel="noreferrer" 
              className="social-pill"
            >
              <LeetCodeIcon /> LeetCode
            </a>
            <a 
              href={`mailto:${PROFILE.links.email}`} 
              className="social-pill"
            >
              <EmailIcon /> Email
            </a>
          </div>
        </div>

        <div className="hero-widget-side fade-in-up delay-1">
          <QuickStats />
        </div>
      </div>
    </section>
  );
}
