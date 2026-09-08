export interface ProfileInfo {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  intro: string;
  bio: string;
  roles: string[];
  links: {
    github: string;
    linkedin: string;
    leetcode: string;
    email: string;
    resume: string;
  };
}

export interface TechGroup {
  cat: string;
  color: string;
  items: string[];
}

export interface ProjectData {
  name: string;
  tag: string;
  tagColor: string;
  desc: string;
  tech: string[];
  live: string | null;
  code: string | null;
  gradient: string;
  bullets: string[];
}

export interface ExperienceData {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  link?: {
    text: string;
    url: string;
  };
}

export interface EducationData {
  institution: string;
  degree: string;
  period: string;
  gpaOrPercent: string;
}

export interface AchievementData {
  title: string;
  desc: string;
  linkText?: string;
  linkUrl?: string;
}

export interface QuickStat {
  value: string;
  label: string;
}

export const PROFILE: ProfileInfo = {
  name: "Khushal Kumar",
  lastName: "Sahu",
  email: "kkskumarsahu31@gmail.com",
  phone: "+91-8081267564",
  intro: "Full-stack developer specializing in MERN stack and AI-integrated applications.",
  bio: "CS undergrad at JUET (GPA 8.54) — I build scalable MERN platforms and AI-driven applications. Experienced in building scalable web platforms using LLMs, Hugging Face models, and modern web technologies. Strong foundation in DSA with 300+ LeetCode problems solved.",
  roles: [
    "MERN Stack Developer",
    "AI / LLM Builder",
    "CS Undergrad @ JUET",
    "Open Source Enthusiast",
  ],
  links: {
    github: "https://github.com/khushalkks",
    linkedin: "https://www.linkedin.com/in/khushal-kumar-sahu-4aaa4a242",
    leetcode: "https://leetcode.com/u/Khushal-Codex/",
    email: "kkskumarsahu31@gmail.com",
    resume: "https://drive.google.com/file/d/1QCypHUJDZBh5UlAdaBPNti8WeOjVY2mY/view?usp=drive_link",
  },
};

export const QUICK_STATS: QuickStat[] = [
  { value: "8.54", label: "GPA · JUET" },
  { value: "300+", label: "LeetCode Solved" },
  { value: "5", label: "Live Projects" },
  { value: "2027", label: "Graduating Year" },
];

export const TECH_GROUPS: TechGroup[] = [
  { cat: "Languages", color: "#6366f1", items: ["Python", "JavaScript", "C++", "Java", "SQL"] },
  { cat: "Frontend", color: "#06b6d4", items: ["React.js", "Tailwind CSS", "Bootstrap", "HTML5/CSS3", "Framer Motion", "Web Speech API"] },
  { cat: "Backend", color: "#10b981", items: ["Node.js", "Express.js", "Flask", "FastAPI", "Firebase", "REST APIs"] },
  { cat: "AI / ML", color: "#f59e0b", items: ["Hugging Face", "scikit-learn", "Google LLM APIs", "NLP"] },
  { cat: "Databases", color: "#ef4444", items: ["MongoDB", "MySQL", "SQLite", "Firebase Realtime DB"] },
  { cat: "Tools", color: "#8b5cf6", items: ["Git", "GitHub", "Postman", "Vercel", "Netlify", "Google Cloud", "VS Code"] },
];

export const PROJECTS: ProjectData[] = [
  {
    name: "Bit-Interview",
    tag: "AI Interview Simulator · LangGraph",
    tagColor: "#06b6d4",
    desc: "An AI-powered technical interview simulator featuring a LangGraph-based adaptive agent for real-time voice rounds, Monaco + Judge0 live code execution, and automated resume-to-JD matching.",
    tech: ["React", "FastAPI", "LangGraph", "MongoDB", "Redis", "Gemini API", "Monaco Editor", "Judge0"],
    live: "https://bit-interview.vercel.app/",
    code: "https://github.com/khushalkks/bit-Interview",
    gradient: "linear-gradient(135deg, rgba(8, 51, 68, 0.15), rgba(6, 182, 212, 0.15))",
    bullets: [
      "Designed a LangGraph-based adaptive AI agent to conduct real-time voice-driven mock interviews.",
      "Built a Monaco + Judge0 code execution sandbox supporting live multi-language coding rounds.",
      "Automated resume-to-JD matching using PyMuPDF parsing and semantic embeddings for personalized questioning.",
    ],
  },
  {
    name: "SatVision",
    tag: "Computer Vision · PyTorch",
    tagColor: "#8b5cf6",
    desc: "A deep learning satellite image change detection engine using a U-Net semantic segmentation model in PyTorch for pixel-level bitemporal analysis, featuring an interactive dark-themed Streamlit dashboard with confidence heatmaps.",
    tech: ["PyTorch", "U-Net", "Streamlit", "Computer Vision", "Sentinel-2", "NumPy", "Pillow"],
    live: "https://reactworld-2brozvokqbcqn2rhympkzh.streamlit.app/",
    code: "https://github.com/khushalkks/React_World",
    gradient: "linear-gradient(135deg, rgba(88, 28, 135, 0.15), rgba(139, 92, 246, 0.15))",
    bullets: [
      "Built a U-Net semantic segmentation model in PyTorch for pixel-level bitemporal satellite change detection.",
      "Optimized a 6-channel input pipeline using combined BCE + Dice loss, achieving 96.8% recall on OSCD dataset.",
      "Deployed an interactive dark-themed Streamlit dashboard featuring confidence heatmaps and model evaluation metrics.",
    ],
  },
  {
    name: "Wellero",
    tag: "Healthcare · MERN Stack",
    tagColor: "#10b981",
    desc: "A scalable healthcare platform for appointment booking and patient–clinic communication, featuring a responsive, animated UI designed to maximize accessibility.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Framer Motion"],
    live: "https://medicenter-frontend.vercel.app",
    code: "https://github.com/khushalkks/MediCenter",
    gradient: "linear-gradient(135deg, rgba(6, 78, 59, 0.15), rgba(16, 185, 129, 0.15))",
    bullets: [
      "Built a scalable healthcare platform for appointment booking and patient–clinic communication.",
      "Implemented secure JWT authentication and optimized MongoDB-backed REST APIs.",
      "Delivered responsive, animated UI improving user engagement and accessibility.",
    ],
  },
  {
    name: "ReadyBoss",
    tag: "AI Job Tracker · MERN Stack",
    tagColor: "#6366f1",
    desc: "A comprehensive job platform integrating Gemini and Cohere APIs for semantic resume evaluation, ATS match scoring, and AI-driven mock interviews.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "Cohere API", "Socket.io", "Tailwind CSS"],
    live: "https://aptitude-x-1cx8-d6j2v5m0w-khushals-projects-24912b0c.vercel.app/",
    code: "https://github.com/khushalkks/AptitudeX",
    gradient: "linear-gradient(135deg, rgba(30, 27, 75, 0.15), rgba(99, 102, 241, 0.15))",
    bullets: [
      "Built a job platform integrating Gemini and Cohere APIs for semantic resume evaluation, keyword match, and ATS scoring.",
      "Developed an AI mock interview tool and learning roadmaps, using Socket.io to deliver real-time progress updates.",
      "Secured routes with JWT and deployed the scalable services across Vercel and Render with a CI-friendly architecture.",
    ],
  },
  {
    name: "CortexCraft",
    tag: "AI Study Assistant",
    tagColor: "#f59e0b",
    desc: "An AI study assistant with summarization, flashcard generation, quiz generating features, interactive Q&A, and customized interview preparation modules.",
    tech: ["React", "Node.js", "Python", "Hugging Face", "MongoDB", "REST APIs"],
    live: "https://codex-psi-teal.vercel.app",
    code: "https://github.com/khushalkks/Codex",
    gradient: "linear-gradient(135deg, rgba(120, 53, 15, 0.15), rgba(245, 158, 11, 0.15))",
    bullets: [
      "Built an AI study assistant with summarization, flashcard generation, quizzes, Q&A, and interview prep.",
      "Integrated Google LLM and Hugging Face models for NLP-based content generation.",
      "Designed a Python AI microservice and connected it seamlessly to a MERN backend via REST APIs.",
    ],
  },
];

export const EXPERIENCES: ExperienceData[] = [
  {
    role: "Summer Intern",
    company: "National Forensic Sciences University (NFSU)",
    period: "May 2026 – July 2026",
    bullets: [
      "Researched LLM-based Abstractive Summarization using Prompt Engineering and NLP.",
      "Applied Hugging Face Transformers, keyword extraction, and ROUGE evaluation for summary optimization.",
    ],
    link: {
      text: "GitHub Research Repo",
      url: "https://github.com/khushalkks/SigExt",
    },
  },
  {
    role: "Challenge Participant",
    company: "Murf AI Coding Challenge",
    period: "July 2025",
    bullets: [
      "Solved algorithmic challenges and explored AI-powered developer workflows in a competitive setting.",
    ],
    link: {
      text: "View Certificate",
      url: "https://drive.google.com/file/d/1GaJ8r8zl0SoBAJgPdVZ64ZP_WYRTapC-/view",
    },
  },
];

export const EDUCATION: EducationData[] = [
  {
    institution: "Jaypee University of Engineering & Technology (JUET)",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2023 – 2027",
    gpaOrPercent: "GPA: 8.54 / 10",
  },
  {
    institution: "Bishop Johnson School & College, Allahabad",
    degree: "Senior Secondary (Class XII)",
    period: "2022",
    gpaOrPercent: "Percentage: 87%",
  },
];

export const ACHIEVEMENTS: AchievementData[] = [
  {
    title: "GirlScript Summer of Code (GSSoC) 2026",
    desc: "Successfully contributed to multiple open-source repositories with 7+ merged Pull Requests, gaining hands-on experience in Git, GitHub, collaboration workflows, and software development best practices.",
    linkText: "GSSoC Profile",
    linkUrl: "https://gssoc.girlscript.org/profile/b9ea674a-8d88-4cb8-b675-35f998b94442",
  },
  {
    title: "Hackathon Finalist – Hacksagon, IIITM Gwalior",
    desc: "Built a Resume Tracker with performance analytics in 36 hours.",
    linkText: "Certificate",
    linkUrl: "https://drive.google.com/file/d/1u42wB6Y1L1H51wXm9amqETDL52eKpl7i/view",
  },
  {
    title: "Walmart Sparkathon 2025",
    desc: "Contributed to scalable solution design in Walmart’s national innovation challenge.",
    linkText: "Certificate",
    linkUrl: "https://drive.google.com/file/d/1-m9qFj4lVJ-WOJg4HdMo_0Q6VxSn2FUw/view",
  },
  {
    title: "Hacktoberfest Participant",
    desc: "Contributed to open-source repositories; raised multiple accepted PRs across GitHub projects.",
    linkText: "Certificate",
    linkUrl: "https://www.holopin.io/hacktoberfest2024/userbadge/cm2ujd9om11530clkrjldyw08",
  },
];
