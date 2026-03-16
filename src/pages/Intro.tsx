"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// Typewriter hook
function useTypewriter(words: string[], speed = 75, pause = 2000): string {
  const [display, setDisplay] = useState("");
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const cur = words[wi];
    let t: ReturnType<typeof setTimeout>;
    if (!del && ci < cur.length) t = setTimeout(() => setCi(c => c + 1), speed);
    else if (!del) t = setTimeout(() => setDel(true), pause);
    else if (del && ci > 0) t = setTimeout(() => setCi(c => c - 1), Math.floor(speed / 2));
    else { setDel(false); setWi(w => (w + 1) % words.length); }
    setDisplay(cur.slice(0, ci));
    return () => clearTimeout(t);
  }, [ci, del, wi, words, speed, pause]);
  return display;
}

// Mouse glow hook
function useMouseGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = useCallback((e: MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);
  useEffect(() => {
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [onMove]);
  return ref;
}

// Data
const ROLES = [
  "MERN Stack Developer",
  "AI / LLM Builder",
  "CS Undergrad @ JUET",
  "Open Source Enthusiast",
];

interface TechGroup { cat: string; color: string; items: string[]; }
const TECH_GROUPS: TechGroup[] = [
  { cat: "Languages", color: "#6366f1", items: ["Python","JavaScript","C++","Java","SQL"] },
  { cat: "Frontend",  color: "#06b6d4", items: ["React.js","Tailwind CSS","Framer Motion","HTML5","CSS3"] },
  { cat: "Backend",   color: "#10b981", items: ["Node.js","Express.js","Flask","FastAPI","Firebase"] },
  { cat: "AI / ML",  color: "#f59e0b", items: ["Hugging Face","Google LLM","scikit-learn","NLP"] },
  { cat: "Databases", color: "#ef4444", items: ["MongoDB","MySQL","SQLite","Firebase DB"] },
  { cat: "Tools",     color: "#8b5cf6", items: ["Git","GitHub","Vercel","Netlify","Google Cloud"] },
];

interface Project {
  name: string; tag: string; tagColor: string;
  desc: string; tech: string[];
  live: string | null; code: string | null; gradient: string;
}
const PROJECTS: Project[] = [
  {
    name: "Wellero",
    tag: "Healthcare · MERN",
    tagColor: "#10b981",
    desc: "Scalable healthcare platform for appointments & patient–clinic communication. Secure JWT auth, optimised REST APIs, mobile-first responsive UI with smooth animations.",
    tech: ["React","Node.js","Express","MongoDB","Tailwind","Framer Motion"],
    live: "#",
    code: "https://healthifnow-frontend1.onrender.com/",
    gradient: "linear-gradient(135deg,#064e3b22,#10b98122)",
  },
  {
    name: "ReadyBoss",
    tag: "Job Tracker · MERN",
    tagColor: "#6366f1",
    desc: "Resume versioning & job-tracking platform. JWT-protected routes, application status pipeline, deployed on Vercel + Render.",
    tech: ["React","Node.js","Express","MongoDB","JWT","Tailwind"],
    live: null,
    code: "https://github.com/khushalkks/YOU_DO_YOU",
    gradient: "linear-gradient(135deg,#1e1b4b22,#6366f122)",
  },
  {
    name: "IntelliNote",
    tag: "AI Study Assistant",
    tagColor: "#f59e0b",
    desc: "6-feature AI study tool — Summarise, Mind Map, Flashcards, Quiz Generator, Q&A, Interview Prep. Powered by Google LLM & Hugging Face.",
    tech: ["React","Python","Node.js","Hugging Face","Google LLM","MongoDB"],
    live: null,
    code: "https://github.com/khushalkks/hello",
    gradient: "linear-gradient(135deg,#78350f22,#f59e0b22)",
  },
];

interface Achievement { title: string; sub: string; }
const ACHIEVEMENTS: Achievement[] = [
  { title: "Hacksagon Finalist", sub: "IIITM Gwalior – Resume Tracker in 36h" },
  { title: "Walmart Sparkathon", sub: "Innovation challenge, March 2025" },
  { title: "250+ LeetCode",      sub: "Arrays, Strings, Recursion, DP" },
  { title: "NIPAM Certified",    sub: "Govt. of India · Ministry of Commerce" },
];

// UPDATE THESE LINKS
const LINKS = {
  github:   "https://github.com/khushalkks",
  linkedin: "https://www.linkedin.com/in/khushal-kumar-sahu-4aaa4a242",
  email:    "kkskumarsahu31@gmail.com",
  resume:   "https://drive.google.com/file/d/1rwqirwqRL7ZH-Vg06nl6JLgs8xaER5eb/view?usp=sharing",
};

// Icons
const GH = () => (
  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);
const LI = () => (
  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const ML = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
  </svg>
);
const FI = () => (
  <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
  </svg>
);
const EX = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
  </svg>
);

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&family=Inter:wght@300;400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:   #050508;
  --bg1:  #0c0c14;
  --bdr:  rgba(255,255,255,0.07);
  --bdr2: rgba(255,255,255,0.12);
  --text: #eeeef5;
  --muted:#6868a0;
  --acc:  #7c6aff;
  --teal: #00e5c3;
  --r:    10px;
}

html, body { background: var(--bg); color: var(--text); font-family: 'Inter', sans-serif; scroll-behavior: smooth; }

.root { min-height: 100vh; overflow-x: hidden; position: relative; --mx: 50%; --my: 30%; }
.root::before {
  content: ''; position: fixed; inset: 0; pointer-events: none; z-index: 0;
  background: radial-gradient(800px circle at var(--mx) var(--my), rgba(124,106,255,0.075) 0%, transparent 65%);
}
.root::after {
  content: ''; position: fixed; inset: 0; pointer-events: none; z-index: 0;
  background-image: linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px);
  background-size: 52px 52px;
}

.wrap { position: relative; z-index: 1; max-width: 1140px; margin: 0 auto; padding: 0 32px; }

nav { display: flex; align-items: center; justify-content: space-between; padding: 26px 0 22px; border-bottom: 1px solid var(--bdr); }
.logo { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.4rem; letter-spacing: -0.02em; background: linear-gradient(135deg,#7c6aff,#00e5c3); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.nav-r { display: flex; align-items: center; gap: 6px; }
.nav-pill { font-family: 'JetBrains Mono', monospace; font-size: 0.69rem; letter-spacing: 0.08em; text-transform: uppercase; padding: 7px 16px; border-radius: 100px; border: 1px solid var(--bdr); color: var(--muted); text-decoration: none; transition: all 0.2s; }
.nav-pill:hover { border-color: var(--acc); color: var(--acc); background: rgba(124,106,255,0.08); }

.hero { display: grid; grid-template-columns: 1fr 310px; gap: 60px; padding: 92px 0 84px; align-items: center; }

@keyframes up { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
.a1 { animation: up 0.6s 0.05s both; }
.a2 { animation: up 0.6s 0.15s both; }
.a3 { animation: up 0.6s 0.25s both; }
.a4 { animation: up 0.6s 0.35s both; }
.a5 { animation: up 0.6s 0.45s both; }
.a6 { animation: up 0.6s 0.55s both; }

.eyebrow { display: inline-flex; align-items: center; gap: 8px; font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--teal); background: rgba(0,229,195,0.07); border: 1px solid rgba(0,229,195,0.22); padding: 6px 14px; border-radius: 100px; margin-bottom: 22px; }
.dot-p { width: 7px; height: 7px; border-radius: 50%; background: var(--teal); animation: pls 1.8s ease-in-out infinite; }
@keyframes pls { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.45; transform: scale(0.8); } }

.h-name { font-family: 'Syne', sans-serif; font-weight: 800; font-size: clamp(3.4rem, 7.8vw, 7rem); line-height: 0.88; letter-spacing: -0.045em; color: var(--text); }
.h-name .gr { background: linear-gradient(120deg,#7c6aff 0%,#a78bfa 45%,#00e5c3 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }

.h-role { font-family: 'JetBrains Mono', monospace; font-size: clamp(0.82rem, 1.7vw, 0.98rem); color: var(--muted); margin-top: 18px; min-height: 1.6em; }
.cur { display: inline-block; width: 2px; height: 0.95em; background: var(--acc); margin-left: 3px; vertical-align: middle; animation: blink 1s step-end infinite; }
@keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }

.h-bio { margin-top: 22px; max-width: 510px; font-size: 0.95rem; line-height: 1.8; color: #8888b8; font-weight: 300; }

.btns { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 34px; }

.btn-resume { display: inline-flex; align-items: center; gap: 9px; padding: 12px 26px; background: #ffffff; color: #050508; font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 0.77rem; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none; border: 3px solid #000000; border-radius: var(--r); box-shadow: 5px 5px 0px #000000; transition: transform 0.14s, box-shadow 0.14s; cursor: pointer; position: relative; overflow: hidden; }
.btn-resume::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(-45deg, transparent, transparent 5px, rgba(0,0,0,0.04) 5px, rgba(0,0,0,0.04) 10px); }
.btn-resume:hover { transform: translate(-3px,-3px); box-shadow: 8px 8px 0px #000000; background: #f0eeff; }
.btn-resume:active { transform: translate(1px,1px); box-shadow: 2px 2px 0 #000000; }

.btn-out { display: inline-flex; align-items: center; gap: 9px; padding: 12px 26px; background: transparent; color: var(--text); font-family: 'JetBrains Mono', monospace; font-weight: 500; font-size: 0.77rem; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none; border: 1px solid var(--bdr2); border-radius: var(--r); transition: all 0.2s; cursor: pointer; }
.btn-out:hover { border-color: var(--acc); color: var(--acc); background: rgba(124,106,255,0.07); }

.socials { display: flex; gap: 9px; margin-top: 28px; }
.soc { display: inline-flex; align-items: center; gap: 7px; padding: 8px 17px; background: var(--bg1); border: 1px solid var(--bdr); border-radius: 100px; color: var(--muted); font-family: 'JetBrains Mono', monospace; font-size: 0.68rem; letter-spacing: 0.08em; text-transform: uppercase; text-decoration: none; transition: all 0.2s; }
.soc:hover { border-color: var(--acc); color: var(--acc); background: rgba(124,106,255,0.08); }

.s-card { background: linear-gradient(160deg,#0e0e1c,#080812); border: 1px solid var(--bdr2); border-radius: 20px; padding: 30px; position: relative; overflow: hidden; }
.s-card::before { content: ''; position: absolute; top: -90px; right: -90px; width: 280px; height: 280px; border-radius: 50%; background: radial-gradient(circle,rgba(124,106,255,0.13),transparent 60%); pointer-events: none; }
.s-card::after { content: ''; position: absolute; bottom: -60px; left: -60px; width: 200px; height: 200px; border-radius: 50%; background: radial-gradient(circle,rgba(0,229,195,0.07),transparent 60%); pointer-events: none; }
.sc-label { font-family: 'JetBrains Mono', monospace; font-size: 0.62rem; letter-spacing: 0.14em; color: var(--teal); text-transform: uppercase; margin-bottom: 6px; }
.sc-row { display: flex; flex-direction: column; padding: 16px 0; position: relative; z-index: 1; }
.sc-row + .sc-row { border-top: 1px solid var(--bdr); }
.sc-num { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 2.3rem; line-height: 1; background: linear-gradient(120deg,#eeeef5 0%,#7c6aff 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.sc-lbl { font-family: 'JetBrains Mono', monospace; font-size: 0.62rem; letter-spacing: 0.12em; color: var(--muted); text-transform: uppercase; margin-top: 3px; }

.sec-hd { display: flex; align-items: center; gap: 16px; margin-bottom: 38px; }
.sec-t { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.85rem; letter-spacing: -0.03em; color: var(--text); white-space: nowrap; }
.sec-line { flex: 1; height: 1px; background: var(--bdr); }
.sec-n { font-family: 'JetBrains Mono', monospace; font-size: 0.66rem; color: var(--muted); letter-spacing: 0.1em; }
.section { padding: 78px 0 0; }

.tech-grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(295px,1fr)); gap: 14px; }
.tc { background: var(--bg1); border: 1px solid var(--bdr); border-radius: 14px; padding: 22px 24px; transition: all 0.25s; position: relative; overflow: hidden; }
.tc::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: var(--c, #6366f1); opacity: 0; transition: opacity 0.25s; }
.tc:hover::before { opacity: 1; }
.tc:hover { border-color: rgba(255,255,255,0.11); transform: translateY(-2px); }
.tc-hd { display: flex; align-items: center; gap: 9px; margin-bottom: 13px; }
.tc-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--c, #6366f1); flex-shrink: 0; }
.tc-cat { font-family: 'JetBrains Mono', monospace; font-size: 0.66rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
.tc-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.tt { background: rgba(255,255,255,0.04); border: 1px solid var(--bdr); border-radius: 6px; padding: 5px 11px; font-family: 'JetBrains Mono', monospace; font-size: 0.68rem; color: #a0a0cc; letter-spacing: 0.04em; transition: all 0.2s; }
.tc:hover .tt { border-color: rgba(255,255,255,0.1); color: var(--text); }

.pj-grid { display: grid; gap: 18px; }
.pj { background: var(--bg1); border: 1px solid var(--bdr); border-radius: 18px; padding: 30px 32px; transition: all 0.3s; position: relative; overflow: hidden; cursor: pointer; }
.pj::after { content: ''; position: absolute; inset: 0; background: var(--pg, transparent); opacity: 0; transition: opacity 0.35s; pointer-events: none; }
.pj:hover::after { opacity: 1; }
.pj:hover { border-color: rgba(255,255,255,0.13); transform: translateY(-3px); box-shadow: 0 24px 60px rgba(0,0,0,0.55); }
.pj-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; position: relative; z-index: 1; }
.pj-name { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1.5rem; letter-spacing: -0.02em; color: var(--text); }
.pj-badge { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 4px 11px; border-radius: 100px; border: 1px solid; margin-top: 3px; display: inline-block; }
.pj-desc { position: relative; z-index: 1; margin-top: 16px; font-size: 0.9rem; line-height: 1.75; color: #8080b8; max-height: 0; overflow: hidden; opacity: 0; transition: max-height 0.4s ease, opacity 0.3s ease; }
.pj:hover .pj-desc { max-height: 200px; opacity: 1; }
.pj-ft { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; margin-top: 18px; flex-wrap: wrap; gap: 10px; }
.pj-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.ptg { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; padding: 3px 8px; border: 1px solid var(--bdr); border-radius: 4px; color: var(--muted); }
.pj-lnks { display: flex; gap: 7px; }
.plnk { display: inline-flex; align-items: center; gap: 5px; font-family: 'JetBrains Mono', monospace; font-size: 0.66rem; letter-spacing: 0.06em; padding: 7px 15px; border: 1px solid var(--bdr2); border-radius: 8px; color: var(--muted); text-decoration: none; text-transform: uppercase; transition: all 0.2s; }
.plnk:hover { border-color: var(--acc); color: var(--acc); background: rgba(124,106,255,0.07); }

.ach-grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(238px,1fr)); gap: 13px; }
.ach { background: var(--bg1); border: 1px solid var(--bdr); border-radius: 14px; padding: 22px; transition: all 0.22s; }
.ach:hover { border-color: rgba(124,106,255,0.35); transform: translateY(-2px); }
.ach-t { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.95rem; color: var(--text); margin-bottom: 5px; }
.ach-s { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; color: var(--muted); letter-spacing: 0.04em; line-height: 1.5; }

.contact-sect { padding: 80px 0 88px; }
.c-box { position: relative; overflow: hidden; background: linear-gradient(160deg,#0f0f1e,#06060f); border: 1px solid var(--bdr2); border-radius: 24px; padding: 68px 60px; text-align: center; }
.c-box::before { content: ''; position: absolute; top: -130px; left: 50%; transform: translateX(-50%); width: 520px; height: 520px; border-radius: 50%; background: radial-gradient(circle,rgba(124,106,255,0.1),transparent 60%); pointer-events: none; }
.c-box::after { content: ''; position: absolute; bottom: -80px; right: -80px; width: 320px; height: 320px; border-radius: 50%; background: radial-gradient(circle,rgba(0,229,195,0.07),transparent 60%); pointer-events: none; }
.c-title { font-family: 'Syne', sans-serif; font-weight: 800; font-size: clamp(2.1rem,5vw,3.8rem); letter-spacing: -0.04em; color: var(--text); position: relative; z-index: 1; }
.c-title .g2 { background: linear-gradient(120deg,#7c6aff,#00e5c3); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.c-sub { margin-top: 13px; font-size: 0.95rem; color: var(--muted); line-height: 1.7; position: relative; z-index: 1; }
.c-acts { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; margin-top: 38px; position: relative; z-index: 1; }

footer { border-top: 1px solid var(--bdr); padding: 22px 0; display: flex; align-items: center; justify-content: space-between; }
.ft { font-family: 'JetBrains Mono', monospace; font-size: 0.66rem; color: var(--muted); letter-spacing: 0.06em; }

@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; padding: 60px 0 50px; }
  .s-card { display: none; }
  .nav-pill:not(:last-child) { display: none; }
  .c-box { padding: 40px 26px; }
  footer { flex-direction: column; gap: 8px; text-align: center; }
  .wrap { padding: 0 20px; }
}
`;

export default function Intro() {
  const role = useTypewriter(ROLES);
  const rootRef = useMouseGlow();

  return (
    <>
      <style>{CSS}</style>
      <div className="root" ref={rootRef}>
        <div className="wrap">

          {/* NAV */}
          <nav>
            <div className="logo">KKS.</div>
            <div className="nav-r">
              {["Stack", "Projects", "Achievements", "Contact"].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} className="nav-pill">{l}</a>
              ))}
            </div>
          </nav>

          {/* HERO */}
          <div className="hero">
            <div>
              <div className="eyebrow a1">
                <span className="dot-p" />
                Available for opportunities
              </div>
              <h1 className="h-name a2">
                Khushal<br />Kumar <span className="gr">Sahu</span>
              </h1>
              <p className="h-role a3">
                {role}<span className="cur" />
              </p>
              <p className="h-bio a4">
                CS undergrad at JUET (GPA 8.86) — I build scalable MERN platforms
                and AI-driven applications. Passionate about LLMs, Hugging Face models,
                and shipping products that make a real difference.
              </p>
              <div className="btns a5">
                <a href={LINKS.resume} target="_blank" rel="noreferrer" className="btn-resume">
                  <FI /> Resume
                </a>
                <a href="#projects" className="btn-out">View Projects</a>
              </div>
              <div className="socials a6">
                <a href={LINKS.github} target="_blank" rel="noreferrer" className="soc"><GH /> GitHub</a>
                <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="soc"><LI /> LinkedIn</a>
                <a href={`mailto:${LINKS.email}`} className="soc"><ML /> Email</a>
              </div>
            </div>

            {/* STAT CARD */}
            <div className="s-card a2">
              <div className="sc-label">Quick Stats</div>
              {[
                ["8.86", "GPA · JUET"],
                ["250+", "LeetCode Problems"],
                ["3",    "Live Projects"],
                ["2027", "Graduating Batch"],
              ].map(([n, l]) => (
                <div className="sc-row" key={l}>
                  <span className="sc-num">{n}</span>
                  <span className="sc-lbl">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TECH STACK */}
        <div className="wrap" id="stack">
          <section className="section">
            <div className="sec-hd">
              <span className="sec-t">Tech Stack</span>
              <div className="sec-line" />
              <span className="sec-n">01</span>
            </div>
            <div className="tech-grid">
              {TECH_GROUPS.map(g => (
                <div
                  className="tc"
                  key={g.cat}
                  style={{ "--c": g.color } as React.CSSProperties}
                >
                  <div className="tc-hd">
                    <div className="tc-dot" />
                    <span className="tc-cat">{g.cat}</span>
                  </div>
                  <div className="tc-tags">
                    {g.items.map(t => <span className="tt" key={t}>{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section className="section" id="projects">
            <div className="sec-hd">
              <span className="sec-t">Projects</span>
              <div className="sec-line" />
              <span className="sec-n">02</span>
            </div>
            <div className="pj-grid">
              {PROJECTS.map(p => (
                <div
                  className="pj"
                  key={p.name}
                  style={{ "--pg": p.gradient } as React.CSSProperties}
                >
                  <div className="pj-top">
                    <div>
                      <div className="pj-name">{p.name}</div>
                      <span
                        className="pj-badge"
                        style={{
                          color: p.tagColor,
                          borderColor: p.tagColor + "44",
                          background: p.tagColor + "11",
                        }}
                      >
                        {p.tag}
                      </span>
                    </div>
                  </div>
                  <p className="pj-desc">{p.desc}</p>
                  <div className="pj-ft">
                    <div className="pj-tags">
                      {p.tech.map(t => <span className="ptg" key={t}>{t}</span>)}
                    </div>
                    <div className="pj-lnks">
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer" className="plnk" onClick={e => e.stopPropagation()}>
                          <EX /> Live
                        </a>
                      )}
                      {p.code && (
                        <a href={p.code} target="_blank" rel="noreferrer" className="plnk" onClick={e => e.stopPropagation()}>
                          <GH /> Source
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ACHIEVEMENTS */}
          <section className="section" id="achievements">
            <div className="sec-hd">
              <span className="sec-t">Achievements</span>
              <div className="sec-line" />
              <span className="sec-n">03</span>
            </div>
            <div className="ach-grid">
              {ACHIEVEMENTS.map(a => (
                <div className="ach" key={a.title}>
                  <div className="ach-t">{a.title}</div>
                  <div className="ach-s">{a.sub}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* CONTACT */}
        <div className="wrap contact-sect" id="contact">
          <div className="sec-hd">
            <span className="sec-t">Contact</span>
            <div className="sec-line" />
            <span className="sec-n">04</span>
          </div>
          <div className="c-box">
            <h2 className="c-title">
              Let&apos;s build something<br /><span className="g2">extraordinary.</span>
            </h2>
            <p className="c-sub">
              Open to internships, collaborations &amp; full-time roles.<br />
              I reply within 24 hours.
            </p>
            <div className="c-acts">
              <a href={`mailto:${LINKS.email}`} className="btn-resume">
                <ML /> kkskumarsahu31@gmail.com
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="btn-out">
                <LI /> LinkedIn
              </a>
              <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn-out">
                <GH /> GitHub
              </a>
            </div>
          </div>

          <footer>
            <span className="ft">2025 Khushal Kumar Sahu</span>
            <span className="ft">React + TypeScript</span>
          </footer>
        </div>
      </div>
    </>
  );
}