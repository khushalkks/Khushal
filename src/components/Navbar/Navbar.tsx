import React from "react";
import "./Navbar.css";

export default function Navbar() {
  const navItems = [
    { label: "Stack", id: "stack" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Education", id: "education" },
    { label: "Achievements", id: "achievements" },
    { label: "Contact", id: "contact" }
  ];

  return (
    <nav className="navbar-container">
      <div className="navbar-wrap">
        <a href="#root" className="navbar-logo">
          KKS<span className="logo-dot">.</span>
        </a>
        <div className="navbar-links">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="navbar-link">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
