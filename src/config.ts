export const siteConfig = {
  name: "Mohamed Aziz Krouna",
  title: "Computer Engineering student",
  description: "aaaaaaaaaaa",
  accentColor: "#0586a3",
  social: {
    email: "mailto:azizkrouna2@gmail.com",
    linkedin: "https://www.linkedin.com/in/mohamed-aziz-krouna/",
    github: "https://github.com/Azizkr20",
  },
  aboutMe:
    "I am a 4th-year Computer Engineering student originally from Tunisia, now based in Istanbul. My passion lies in bridging full-stack development with data analysis and machine learning—building everything from responsive web and mobile applications to intelligent data pipelines. Beyond my technical studies, I work as a part-time English teacher, which has sharpened my communication and leadership skills. I am currently seeking an internship or engineering role where I can apply my experience to solve real-world problems.",
  skills: ["Javascript", "React", "Node.js", "Express.js", "MongoDB", "Passport.js", "Python", "Django", "PostgreSQL", "Odoo", "Cloudinary", "Flutter", "Dart", "Scikit-learn", "Pandas", "Docker", "Git"],
  projects: [
    {
      name: "KitchenMatrix-AI | Cozy Kitchen Customizer & Dual-Engine AI Chef Platform",
      description:
        "A highly interactive, full-stack kitchen simulation and AI recipe planner. Features an interactive virtual refrigerator for ingredient management, a cozy customizable kitchen space, dynamic Chart.js macro tracking, and a smart Mind-Map SVG connector engine. Powered by a resilient Dual-Engine AI Chef (OpenRouter Llama 3 & Anthropic Claude 3.5 Sonnet) with offline heuristic fallbacks.",
      link: "https://github.com/Azizkr20/KitchenMatrix-AI",
      skills: ["React", "Node.js", "Express.js", "MongoDB", "Claude SDK", "OpenRouter API", "Chart.js", "SVG/CSS Rendering"],
    },
    {
      name: "TunCamp | Map-Integrated Tunisian Campsite Finder & Safety Platform | Lead Full-Stack Developer",
      description:
        "A full-stack web application that serves as an interactive platform for discovering Tunisian campsites. Built with a Node.js/Express.js backend and a responsive UI, it integrates Map APIs for real-time navigation and campsite location. Features a community-driven safety rating system, user reviews, and secure authentication to help outdoor enthusiasts find and share secure locations.",
      link: "https://github.com/Azizkr20/TunCamp",
      skills: ["JavaScript","Node.js", "Express.js", "MongoDB", "Mapping APIs", "UI/UX Design"],
    },
    {
      name: "HopeToHire | ATS-Optimized Job Portal & CV Scanner | Front-End Architect & Developer",
      description:
        "Co-developed a next-generation Applicant Tracking System (ATS) job portal. Engineered the responsive front-end architecture and built an automated CV scanning feature to parse, analyze, and validate candidate resume compatibility in real time.",
      link: "https://github.com/AlaFellah/hop2hire",
      skills: ["JavaScript","Django", "PostgreSQL", "Team Collaboration"],
    },
    {
      name: "The Book Corner",
      description:
      "A comprehensive library management system featuring a drag-and-drop Odoo frontend and a robust Python/PostgreSQL backend for seamless book tracking and user management.",
      link: "#", // Replace with your GitHub link if you have one
      skills: ["Python", "Odoo", "PostgreSQL"],
    },
    {
      name: "CivicMind | Urban Problem Early-Warning Analytics Dashboard | Data & ML Engineer",
      description:
        "4th-year Computer Engineering Design Project. An urban analytics dashboard engineered to detect emerging city infrastructure issues early by clustering citizen reports and uncovering recurring failure patterns. Implemented DBSCAN spatial clustering to isolate geographic hotspots, Association Rule Mining to detect co-occurring issues, and a custom reporting-bias-adjusted risk scoring KPI.",
      link: "",
      skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "DBSCAN", "Data Analytics"],
    },
    {
      name: "ROTA | AI-Powered Lecture Note OCR & Study Platform | Mobile App Developer",
      description:
        "Co-developed a cross-platform mobile application that digitizes handwritten lecture notes using AI-powered OCR, automatically filters for English academic content, and enables community-driven text corrections (\"Objections\"). Architected clean state management with Cubit and local offline persistence with Hive.",
      link: "",
      skills: ["Flutter", "Dart", "Cubit", "Hive", "AI OCR", "Team Collaboration"],
    },
    {
      name: "Automated CV/OCR Parsing Pipeline | NLP & Document Extraction",
      description:
        "An end-to-end automated resume extraction pipeline that parses unstructured PDF and image CVs into validated, structured JSON schemas for recruitment workflows, combining OCR text extraction with custom NLP entity recognition and strict schema validation.",
      link: "",
      skills: ["Python", "spaCy", "Pydantic", "OCR", "NLP"],
    },
  ],
  experience: [
    {
      company: "Oasis Infobyte (Remote)",
      title: "Machine Learning Intern (OIB-SIP)",
      dateRange: "September 2026 — October 2026",
      bullets: [
        "Built, evaluated, and demonstrated end-to-end supervised and NLP machine learning models in Python using Scikit-learn and Pandas.",
        "Engineered multi-class Iris species classification and regression models for used car price prediction with feature preprocessing and metric evaluation.",
        "Developed an NLP-based SMS/email spam detection pipeline and produced technical video demonstrations of model performance.",
      ],
    },
    {
      company: "Taurus Defense Competition",
      title: "Lead Software Programmer",
      dateRange: "Competition Cycle 2024/2025",
      bullets: [
      "Engineered the core logic and central algorithms for the competition entry, ensuring system stability during high-pressure live trials.",
      "Integrated custom software with hardware components in collaboration with the mechanical engineering team under strict technical constraints.",
      "Optimized system performance to handle real-time data processing and hardware response triggers."
  ],
    },
    {
      company: "English Time Şirinevler",
      title: "English Language Instructor",
      dateRange: "2024 — Present",
      bullets: [
      "Translated complex language concepts into actionable lessons for diverse student groups, enhancing their public speaking and presentation abilities.",
      "Managed schedules and curriculum development for large classes, demonstrating professional maturity and high-level time management.",
      "Facilitated cross-cultural communication in an educational environment, leveraging fluency in Arabic, French, and English."
  ],
    },
  ],
  education: [
    {
      school: "Istanbul Beykent University",
      degree: "Bachelor of Science in Computer Engineering",
      dateRange: "2023 — Present",
      achievements: [
        "Completed 500+ hours of coursework [Object-Oriented Programming, Data Structure And Algorithms, Data Base Management Systems, Mobile Application Programming, ...]",
        "Leadership & Personal Growth",
        "Consistently applied problem-solving skills across C, Python, and SQL environments."
      ],
    },
  ],
  certifications: [
    {
      name: "Kaggle 5-Day AI Agents & Vibe Coding Intensive",
      issuer: "Kaggle",
      dateRange: "June 2026",
      details: [
        "Built AI agents using Agent Development Kit (ADK), Model Context Protocol (MCP), and Antigravity IDE/CLI.",
      ],
    },
    {
      name: "MLOps Zoomcamp (Self-Paced)",
      issuer: "DataTalks.Club",
      dateRange: "2026",
      details: [
        "Hands-on engineering with Docker, Jupyter Notebooks, GitHub Codespaces, and reproducible ML pipelines.",
      ],
    },
    {
      name: "McKinsey.org Forward Program (Core Skills Level)",
      issuer: "McKinsey.org",
      dateRange: "",
      details: [],
    },
    {
      name: "CS50's Introduction to Computer Science",
      issuer: "Harvard University (via edX)",
      dateRange: "",
      details: [],
    },
    {
      name: "The Web Developer Bootcamp",
      issuer: "Udemy",
      dateRange: "",
      details: [],
    },
  ],
};
