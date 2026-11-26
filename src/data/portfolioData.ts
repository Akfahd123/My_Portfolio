import type { Project, SkillCategory, TimelineItem } from '../types';

export const PERSONAL_INFO = {
  name: "Aakif Ahamed",
  role: "Computer Science Undergraduate | Aspiring Full-Stack Developer",
  tagline: "Bridging creative ideas and rock-solid code to build impactful, scalable web applications.",
  shortBio: "I'm a passionate Computer Science graduate with a strong interest in building innovative and user-friendly digital solutions. I enjoy turning ideas into practical applications, exploring new technologies, and continuously improving my skills to create meaningful software experiences.",
  email: "aakifahmd2002@gmail.com",
  github: "https://github.com/Akfahd123",
  githubUsername: "Akfahd123",
  linkedin: "https://www.linkedin.com/in/aakif-ahamed/",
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
    id: "devconnect",
    title: "DevConnect - Developer Community & Collab Hub",
    tagline: "Full-stack social platform enabling developers to share projects and collaborate",
    description: "A comprehensive MERN stack platform where developers create profiles, showcase portfolios, publish code snippets, and discover fellow collaborators. Features real-time notifications, modular discussions, and responsive glassmorphism UI.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"],
    features: [
      "Custom JWT authentication with protected routes and role permissions",
      "Dynamic feed with like, comment, and bookmark features",
      "Interactive profile page with skill badges and GitHub links",
      "Mobile-first responsive layout with dark/light theme synergy"
    ],
    githubUrl: "https://github.com/Akfahd123/devconnect-mern",
    liveUrl: "https://devconnect-demo.vercel.app",
    featured: true,
    category: "Full-Stack",
    stats: [
      { label: "Architecture", value: "REST API + MERN" },
      { label: "DB Engine", value: "MongoDB Atlas" },
      { label: "Auth", value: "JWT Tokens" }
    ]
  },
  {
    id: "inventorypro",
    title: "InventoryPro - Smart Stock & Warehouse Manager",
    tagline: "Relational database driven inventory control and reporting dashboard",
    description: "A robust inventory management system powered by a normalized MySQL schema and Express backend. Offers real-time stock tracking, low inventory alerts, automated purchase order drafts, and visual analytics.",
    tags: ["React", "MySQL", "Express.js", "Node.js", "Tailwind CSS", "Recharts"],
    features: [
      "Normalized relational schema optimized for high transaction throughput",
      "Interactive data tables with multi-column filtering, search, and pagination",
      "Automated low-stock warning indicators and batch status updates",
      "Exportable PDF/CSV sales reports and supplier tracking"
    ],
    githubUrl: "https://github.com/Akfahd123/inventorypro-mysql",
    liveUrl: "https://inventorypro-demo.vercel.app",
    featured: true,
    category: "Database / API",
    stats: [
      { label: "Database", value: "MySQL Relational" },
      { label: "Tables", value: "12+ Linked Entities" },
      { label: "Performance", value: "<150ms Queries" }
    ]
  },
  {
    id: "nexusmart",
    title: "NexusMart - Modern E-Commerce Platform",
    tagline: "Feature-packed digital storefront with cart management and product filters",
    description: "A full-scale shopping experience showcasing state management, categorized product catalogs, dynamic search with debouncing, cart persistence, and a streamlined mock checkout workflow.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Context API"],
    features: [
      "Cart state synchronization with localStorage persistence",
      "Multi-criteria filtering by category, price range, and rating",
      "Product showcase with image carousels and stock badges",
      "Mock order placement with confirmation receipts and status timeline"
    ],
    githubUrl: "https://github.com/Akfahd123/nexusmart-store",
    liveUrl: "https://nexusmart-store.vercel.app",
    featured: true,
    category: "Full-Stack",
    stats: [
      { label: "State", value: "Context + Hooks" },
      { label: "Catalog", value: "Dynamic CRUD" },
      { label: "Design", value: "Tailwind UI" }
    ]
  },
  {
    id: "taskflow",
    title: "TaskFlow - Agile Kanban & Sprint Board",
    tagline: "Intuitive task management with interactive drag-and-drop workflow",
    description: "A productivity board designed for sprint planning and personal goal tracking. Built with React and TypeScript, emphasizing clean code, keyboard accessibility, and snappy local state updates.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Local Storage", "Framer Motion"],
    features: [
      "Drag-and-drop task status progression (To Do, In Progress, Done)",
      "Priority color tags, deadline countdowns, and subtask checklists",
      "Full keyboard navigation and clear contrast accessibility",
      "Zero dependency offline-first data backup"
    ],
    githubUrl: "https://github.com/Akfahd123/taskflow-board",
    liveUrl: "https://taskflow-demo.vercel.app",
    featured: false,
    category: "Frontend",
    stats: [
      { label: "Type Safety", value: "100% TypeScript" },
      { label: "Animation", value: "Framer Motion" },
      { label: "Speed", value: "Instant UI" }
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
