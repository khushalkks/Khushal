import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import TechStack from "../components/TechStack/TechStack";
import Projects from "../components/Projects/Projects";
import Experience from "../components/Experience/Experience";
import Education from "../components/Education/Education";
import Achievements from "../components/Achievements/Achievements";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";
import { useMouseGlow } from "../hooks/useMouseGlow";

export default function Intro() {
  const rootRef = useMouseGlow();

  return (
    <div className="app-container" ref={rootRef}>
      <Navbar />
      <div className="wrap">
        <Hero />
        <TechStack />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}