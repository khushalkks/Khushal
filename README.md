# 🌌 Khushal Kumar Sahu — Full-Stack AI Engineer

<div align="center">

![Header Banner](https://img.shields.io/badge/PORTFOLIO-KHUSHAL_KUMAR_SAHU-6366f1?style=for-the-badge&logo=visual-studio-code&logoColor=white)

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-MERN-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployment-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![LeetCode](https://img.shields.io/badge/LeetCode-300+-FFA116?style=for-the-badge&logo=leetcode&logoColor=black)](https://leetcode.com/u/Khushal-Codex/)

<p align="center">
  <a href="https://github.com/khushalkks">✨ Live Portfolio</a> • 
  <a href="https://www.linkedin.com/in/khushal-kumar-sahu-4aaa4a242">💼 LinkedIn</a> • 
  <a href="https://leetcode.com/u/Khushal-Codex/">⚡ LeetCode</a> • 
  <a href="mailto:kkskumarsahu31@gmail.com">📧 Email Me</a>
</p>

</div>

---

## 📌 Executive Summary

A state-of-the-art developer portfolio built as a modular React single-page application. The interface leverages **Vanilla CSS** for premium dark-mode glassmorphic cards, mouse glow hover coordinate tracking, and viewport entrance triggers without relying on heavyweight libraries. 

> [!NOTE]
> All resume contents (projects, timeline, credentials, links) are structured in a centralized data file (`portfolioData.ts`), facilitating updates within minutes.

---

## 🎨 Interactive Micro-Animations & Features

| Feature | Rationale | Technical Implementation |
| :--- | :--- | :--- |
| **🌌 Cursor Mouse Glow** | Gives a premium, immersive ambient backdrop. | Custom `useMouseGlow` hook binding coordinate variables to CSS. |
| **🌊 Scroll-Spy Reveals** | Animates sections into the viewport dynamically. | `useScrollActive` hook utilizing native `IntersectionObserver`. |
| **⚡ Terminal Typewriter** | Loops through active skills and developer roles. | `useTypewriter` scheduling characters dynamically. |
| **📊 Quick Stats Dashboard** | Provides quick metrics (LeetCode, GPA, graduation). | Reactive flex grids styled with border-glow variables. |
| **✨ Glassmorphic Cards** | Elevates aesthetics to a high-end SaaS feel. | Backdrop filters (`blur(16px)`) and translucent border borders. |

---

## 🛠️ Codebase Architecture & Modular Mapping

The codebase has been refactored from a single monolithic file into a clean directory layout dividing layout, hooks, data, and styles:

```text
src/
├── components/          # Reusable JSX components
│   ├── Navbar/          # Glassmorphic header with scroll navigation
│   ├── Hero/            # Greeting layout, typewriter, CTAs, and socials
│   ├── QuickStats/      # Dynamic metric display cards
│   ├── TechStack/       # Category grid (Languages, Frontend, Backend, ML, Tools)
│   ├── Projects/        # Featured projects showing Git & Demo links
│   ├── Experience/      # Vertical experience timeline with glowing nodes
│   ├── Education/       # Academic timeline cards (JUET & Bishop Johnson)
│   ├── Achievements/    # Coding milestones & certificates
│   ├── Contact/         # Email button CTA & social grid
│   └── Footer/          # Copyright credentials
│
├── data/
│   └── portfolioData.ts # Data layer: CENTRALIZED profile, stats, and links
│
├── hooks/
│   ├── useMouseGlow.ts   # Cursor background glow controller
│   ├── useScrollActive.ts # Scroll reveal trigger
│   └── useTypewriter.ts   # Role typing state hook
│
├── pages/
│   └── Intro.tsx        # Container combining modular component items
│
├── App.tsx              # App root
└── index.css            # Core design system tokens, fonts, and grid overrides
```

---

## 💡 Featured Projects & Source Repositories

### 🏥 Wellero — Full-Stack Medical Care Platform
*   *Stack:* React, Node.js, Express, MongoDB, Tailwind, Framer Motion
*   *Highlights:* Automated appointment schedules, JWT authentication, responsive mobile animations.
*   *Links:* [Source Code](https://github.com/khushalkks/MediCenter) | [Live Demo](https://medicenter-frontend.vercel.app)

### 📈 ReadyBoss — Resume & Job tracker
*   *Stack:* React, Node.js, Express, MongoDB, Gemini API, Cohere API, Socket.io
*   *Highlights:* ATS match analytics, AI mockup interviews, live WebSocket progress updates.
*   *Links:* [Source Code](https://github.com/khushalkks/AptitudeX) | [Live Demo](https://aptitude-x-1cx8-d6j2v5m0w-khushals-projects-24912b0c.vercel.app/)

### 📝 CortexCraft — AI Study Companion
*   *Stack:* React, Node.js, Python, Hugging Face NLP, MongoDB
*   *Highlights:* Summarization engine, flashcard quizzer, Python microservice, REST API connects.
*   *Links:* [Source Code](https://github.com/khushalkks/Codex) | [Live Demo](https://codex-psi-teal.vercel.app)

---

## ⚙️ Running Locally

Follow these steps to run a local sandbox copy:

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/khushalkks/Khushal.git
    cd my-portfolio
    ```

2.  **Install Node Modules:**
    ```bash
    npm install
    ```

3.  **Launch Local Server:**
    ```bash
    npm start
    ```
    *Open [http://localhost:3000](http://localhost:3000) to view it live in your browser.*

4.  **Produce Production Build:**
    ```bash
    npm run build
    ```