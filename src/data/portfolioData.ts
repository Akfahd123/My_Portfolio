import type { Project, SkillCategory, TimelineItem } from '../types';

export const PERSONAL_INFO = {
  name: "Aakif Ahamed",
  role: "Computer Science Undergraduate | Aspiring Full-Stack Developer",
  tagline: "Bridging creative ideas and solid engineering with AI-powered innovation to build impactful, scalable web applications and intelligent real-world solutions.",
  shortBio: "I'm a passionate Computer Science graduate with a strong interest in building innovative and user-friendly digital solutions. I enjoy turning ideas into practical applications, exploring new technologies, and continuously improving my skills to create meaningful software experiences.",
  email: "aakifahmd2002@gmail.com",
  github: "https://github.com/Akfahd123",
  githubUsername: "Akfahd123",
  linkedin: "https://www.linkedin.com/in/aakifahamed123/",
  linkedinName: "Aakif Ahamed",
  location: "Sri Lanka",
  status: "Available for internships & junior developer roles",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "MERN & Full-Stack Core",
    description: "Core technologies I use daily to architect end-to-end web applications",
    skills: [
      { name: "React.js", level: "Advanced", icon: "Atom", isPrimary: true },
      { name: "Node.js", level: "Proficient", icon: "Server", isPrimary: true },
      { name: "Express.js", level: "Proficient", icon: "Cpu", isPrimary: true },
      { name: "MongoDB", level: "Proficient", icon: "Database", isPrimary: true },
      { name: "MySQL", level: "Proficient", icon: "Table2", isPrimary: true },
      { name: "JavaScript (ES6+)", level: "Advanced", icon: "FileCode2", isPrimary: true },
    ]
  },
  {
    title: "Frontend & Mobile Engineering",
    description: "Crafting responsive, intuitive user interfaces and cross-platform mobile apps",
    skills: [
      { name: "React Native", level: "Proficient", icon: "Smartphone", isPrimary: true },
      { name: "TypeScript", level: "Intermediate", icon: "Code2" },
      { name: "Tailwind CSS", level: "Advanced", icon: "Palette" },
      { name: "HTML5 / Semantic Web", level: "Advanced", icon: "Layout" },
      { name: "CSS3 / Modern Layouts", level: "Advanced", icon: "Layers" },
      { name: "Framer Motion", level: "Intermediate", icon: "Sparkles" },
      { name: "Responsive UI/UX", level: "Advanced", icon: "Smartphone" },
    ]
  },
  {
    title: "Backend & Databases",
    description: "Designing RESTful APIs, schemas, and data persistence layers",
    skills: [
      { name: "RESTful APIs", level: "Proficient", icon: "Network" },
      { name: "Relational DB Design", level: "Proficient", icon: "Boxes" },
      { name: "Mongoose ODM", level: "Proficient", icon: "HardDrive" },
      { name: "CRUD Architectures", level: "Advanced", icon: "Workflow" },
      { name: "JWT Auth & Security", level: "Intermediate", icon: "ShieldCheck" },
      { name: "API Integration", level: "Proficient", icon: "Share2" },
    ]
  },
  {
    title: "Tools & DevOps",
    description: "Modern development workflow and deployment ecosystem",
    skills: [
      { name: "Git & GitHub", level: "Proficient", icon: "GitBranch" },
      { name: "Postman", level: "Proficient", icon: "Send" },
      { name: "Vite / Modern Bundlers", level: "Proficient", icon: "Zap" },
      { name: "VS Code", level: "Advanced", icon: "Terminal" },
      { name: "Vercel & Netlify", level: "Proficient", icon: "Cloud" },
      { name: "npm / Package Mgmt", level: "Proficient", icon: "Package" },
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "doxmind-ai",
    title: "DoxMind AI (DocAI) – AI-Powered Document Intelligence & RAG System",
    tagline: "Individual full-stack AI document intelligence and Retrieval-Augmented Generation platform",
    description: "Developed a full-stack AI-powered document intelligence platform using React 19, FastAPI, and Google Gemini 2.5 Flash. Enables semantic search across PDF, DOCX, TXT, and Markdown files with streaming RAG responses, page-level citations, and map-reduce summarization.",
    tags: ["React 19", "FastAPI", "Gemini 2.5 Flash", "ChromaDB", "Sentence Transformers", "Docker"],
    features: [
      "Document processing and semantic search via ChromaDB and Sentence Transformers (PDF, DOCX, TXT, MD)",
      "Retrieval-Augmented Generation (RAG) with streaming responses and page-level source citations",
      "Map-reduce document summarization with short, detailed, and key takeaway formats",
      "Containerized with Docker and Docker Compose for simplified deployment"
    ],
    githubUrl: "https://github.com/Akfahd123",
    featured: true,
    category: "Full-Stack",
    stats: [
      { label: "AI Engine", value: "Gemini 2.5 Flash" },
      { label: "Vector DB", value: "ChromaDB" },
      { label: "Deployment", value: "Docker Compose" }
    ]
  },
  {
    id: "twintec",
    title: "TwinTec – Vocational Training Center App & Website",
    tagline: "Collaborative mobile application and web platform for a vocational training center",
    description: "Collaborated with a team to develop a cross-platform mobile application and web platform for a vocational training center using React Native, Expo, TypeScript, and Node.js. Built Express.js backend services with MongoDB Atlas and Mongoose, featuring role-based access control for administrators, instructors, and students.",
    tags: ["React Native", "Expo", "TypeScript", "Node.js", "Express.js", "MongoDB Atlas", "Axios"],
    features: [
      "JWT-based authentication with bcrypt password hashing",
      "Role-based access control for administrators, instructors, and students",
      "Backend services powered by Express.js, MongoDB Atlas, and Mongoose",
      "Frontend-backend integration via Axios and React Context auth state"
    ],
    githubUrl: "https://github.com/Akfahd123",
    featured: true,
    category: "Full-Stack",
    stats: [
      { label: "Platform", value: "Mobile & Web" },
      { label: "DB Engine", value: "MongoDB Atlas" },
      { label: "Auth", value: "JWT + RBAC" }
    ]
  },
  {
    id: "jewelry-pos",
    title: "Jewelry Shop Website & Point-of-Sale (POS) System",
    tagline: "Individual full-stack jewelry shop management website and POS system",
    description: "Independently designed and developed a jewelry shop management website and POS system using React, Node.js, and Express.js. Built dedicated interfaces for Billing, Inventory, Customers, Reports, and Settings with Vite API proxying and SQLite persistence.",
    tags: ["React", "Vite", "Node.js", "Express.js", "SQLite (node:sqlite)", "CSS"],
    features: [
      "Dedicated interfaces for Billing, Inventory, Customers, Reports, and Settings",
      "Backend REST API services built with Node.js and Express.js",
      "Lightweight local data management using Node.js built-in node:sqlite module",
      "Configured Vite development/build pipeline with frontend-to-backend API proxying"
    ],
    githubUrl: "https://github.com/Akfahd123",
    featured: true,
    category: "Full-Stack",
    stats: [
      { label: "Type", value: "POS & Web App" },
      { label: "Database", value: "node:sqlite" },
      { label: "Modules", value: "5 Core Views" }
    ]
  },
  {
    id: "lms-opensource",
    title: "Learning Management System (LMS)",
    tagline: "Collaborative open-source web-based educational platform",
    description: "Collaborated with colleagues to develop a web-based Learning Management System using HTML, CSS, and JavaScript. Focused on creating a responsive, accessible, and user-friendly interface for an educational platform.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive UI", "Open Source"],
    features: [
      "Structured semantic frontend interfaces built with HTML5",
      "Clean, responsive styling and layout presentation using CSS3",
      "Interactive client-side functionality powered by vanilla JavaScript",
      "Collaborative team workflow focused on usability and educational UX"
    ],
    githubUrl: "https://github.com/Akfahd123",
    featured: true,
    category: "Frontend",
    stats: [
      { label: "Type", value: "Open-Source" },
      { label: "Stack", value: "HTML / CSS / JS" },
      { label: "Focus", value: "Responsive UX" }
    ]
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "cs-degree",
    year: "Present",
    period: "Ongoing",
    title: "Bachelor of Science in Computer Science",
    institution: "University Undergraduate Program",
    location: "Computer Science Dept.",
    type: "education",
    description: "Pursuing in-depth academic foundations in software engineering principles, algorithm design, distributed computing, and relational database management systems.",
    highlights: [
      "Core Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Web Engineering",
      "Hands-on project work focusing on full-stack application development and system analysis",
      "Active participant in technical workshops, hackathons, and software problem-solving sessions"
    ]
  },
  {
    id: "mern-specialization",
    year: "2024",
    period: "Specialization",
    title: "Full-Stack MERN & Database Specialization",
    institution: "Self-Driven & Project Mentorship",
    location: "Independent Learning",
    type: "milestone",
    description: "Dedicated focused hours mastering full-cycle web development using React, Express, Node.js, MongoDB, and MySQL.",
    highlights: [
      "Built multiple production-style full-stack applications with authentication and database schemas",
      "Deep-dived into asynchronous programming, RESTful API design standards, and state architecture",
      "Emphasized clean coding standards, component modularity, and responsive modern styling with Tailwind CSS"
    ]
  },
  {
    id: "foundation",
    year: "2022 - 2023",
    period: "Foundations",
    title: "Foundations in Programming & Web Technologies",
    institution: "Academic & Practical Training",
    location: "Core Studies",
    type: "education",
    description: "Built rigorous core competencies in structured programming, problem solving, computational logic, and web standards.",
    highlights: [
      "Mastered programming logic, algorithmic thinking, and debugging workflows",
      "Learned relational database modeling (ER diagrams, normalization up to 3NF, SQL joins)",
      "Developed interactive static and client-side applications using modern JavaScript and DOM APIs"
    ]
  }
];
