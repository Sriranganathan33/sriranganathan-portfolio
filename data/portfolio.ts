export const PROFILE = {
  name: "Sriranganathan J",
  title: "Backend Developer | Software Engineer",
  location: "Bengaluru, India",
  organization: "Rubixe AI Solutions",
  experienceDuration: "March 2025 – Present",
  tagline: "Engineering Scalable Systems. Building Intelligent Experiences.",
  supportingStatement:
    "I build robust backend architectures, enterprise applications and intelligent digital products that solve real-world problems.",
  about: {
    heading: "Beyond Writing Code.",
    paragraphs: [
      "I am a Software Engineer at Rubixe AI Solutions with hands-on experience developing backend systems, enterprise applications, SaaS platforms, mobile applications, authentication systems and third-party integrations.",
      "My professional work involves building application workflows, developing APIs, implementing role-based authorization, integrating AI capabilities and connecting business applications with external services.",
      "I enjoy solving engineering challenges and transforming complex requirements into practical and scalable software solutions.",
      "My interests include backend engineering, application architecture, AI integration, cloud infrastructure and automation.",
    ],
  },
  education: {
    degree: "Bachelor of Engineering",
    specialization: "Computer Science and Engineering",
    university: "Sathyabama University",
    graduation: "2025",
    cgpa: "8.47",
  },
  philosophy: {
    heading: "Build With Purpose. Engineer With Precision.",
    paragraphs: [
      "I believe great software comes from thoughtful engineering, clean architecture and a commitment to solving meaningful problems.",
      "My goal is to build scalable systems, intelligent applications and reliable digital experiences that create real value.",
    ],
  },
  contact: {
    heading: "Let's Build Something Extraordinary.",
    description:
      "Open to exciting engineering opportunities, meaningful collaborations and challenging projects.",
    email: "sriranganathanj893@gmail.com",
    phone: "+91 9342217610",
    phoneHref: "tel:+919342217610",
    linkedinUrl: "https://www.linkedin.com/in/sriranganathanj33",
    linkedinLabel: "linkedin.com/in/sriranganathanj33",
    githubUrl: "https://github.com/Sriranganathan33",
    githubLabel: "github.com/Sriranganathan33",
    resumeUrl: "/Sriranganathan_J_Resume.pdf",
  },
} as const;

export const EXPERIENCE = {
  company: "Rubixe AI Solutions",
  role: "Junior Software Engineer",
  period: "March 2025 – Present",
  location: "Bengaluru, India",
  description:
    "Engineering backend systems, full-stack enterprise applications, React Native mobile apps, REST APIs, database optimizations, authentication & RBAC systems, AI & MCP integrations, payment/Zoom integrations, SaaS platforms, and automation testing.",
  contributions: [
    "Backend development",
    "Full-stack application development",
    "Python and Django development",
    "PHP backend development",
    "React frontend development",
    "React Native mobile development",
    "Enterprise ERP development",
    "REST API development",
    "Database optimization",
    "Authentication and authorization systems",
    "AI-powered application features",
    "MCP integration",
    "Third-party API integrations",
    "Payment integrations",
    "Zoom integrations",
    "SaaS application development",
    "Automation testing",
  ],
};

export const SKILL_CATEGORIES = [
  {
    title: "Backend Development",
    items: ["PHP", "Python", "Django", "Node.js"],
  },
  {
    title: "Frontend Development",
    items: ["React", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Mobile Development",
    items: ["React Native"],
  },
  {
    title: "Database",
    items: ["SQL", "Database Design", "Query Optimization"],
  },
  {
    title: "API & Architecture",
    items: [
      "REST APIs",
      "API Integration",
      "Authentication",
      "Google Authentication",
      "Role-Based Access Control",
      "Payment Gateway Integration",
    ],
  },
  {
    title: "AI & Intelligent Applications",
    items: [
      "AI Integration",
      "LLM Applications",
      "RAG",
      "AI Agents",
      "Model Context Protocol (MCP)",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: ["Docker", "AWS", "Cloud Infrastructure", "DevOps"],
  },
  {
    title: "Testing & Automation",
    items: ["Automation Testing", "Application Testing", "Workflow Automation"],
  },
];

export const TOOLKIT_GROUPS = [
  {
    category: "AI-Assisted Development",
    tools: ["Antigravity", "Claude", "Cursor"],
  },
  {
    category: "Development & Deployment",
    tools: ["Git", "Vercel", "Instabox"],
  },
  {
    category: "Infrastructure",
    tools: ["Docker", "AWS"],
  },
  {
    category: "Testing",
    tools: ["Automation Testing"],
  },
];

export const MCP_ARCHITECTURE_LAYERS = [
  {
    step: "01",
    title: "Six Login Roles",
    detail: "Six distinct role entry points and tailored enterprise experiences.",
  },
  {
    step: "02",
    title: "Authentication and Authorization",
    detail: "Centralized credential verification and session identity context.",
  },
  {
    step: "03",
    title: "Role-Based Access Control",
    detail: "Granular role-specific permission enforcement across data and views.",
  },
  {
    step: "04",
    title: "MCP Integration Layer",
    detail: "Role-aware Model Context Protocol bridge embedded across all six roles.",
  },
  {
    step: "05",
    title: "AI-Powered Application Capabilities",
    detail: "Context-grounded AI workflows operating strictly within role permissions.",
  },
];

export interface ProjectData {
  id: string;
  number: string;
  title: string;
  category: string;
  tech: string;
  techList: string[];
  description: string;
  features: string[];
  contributions: string[];
  architectureSummary: string;
  architectureLayers: { label: string; detail: string }[];
  challenge: string;
  solution: string;
  accentGradient: string;
}

export const PROJECTS: ProjectData[] = [
  {
    id: "candidate-portal-lms",
    number: "01",
    title: "Candidate Portal / LMS & Online Examination Platform",
    category: "EdTech & Enterprise LMS",
    tech: "Python, Django, React, AI Integration",
    techList: ["Python", "Django", "React", "AI Integration"],
    description:
      "A full-fledged Learning Management System and candidate portal with online examination capabilities and integrated AI features.",
    features: [
      "Complete LMS functionality",
      "Candidate management",
      "Online examination system",
      "AI-powered features",
      "Application workflows",
      "Backend and frontend development",
    ],
    contributions: [
      "Designed Django backend models and REST APIs for courses, candidates, and examination sessions",
      "Built responsive React interfaces for candidate onboarding, learning modules, and assessment flows",
      "Integrated AI-powered capabilities directly into learning and evaluation workflows",
    ],
    architectureSummary:
      "Decoupled React SPA communicating with a Django REST backend and AI integration layer for structured LMS and examination state management.",
    architectureLayers: [
      { label: "Presentation", detail: "React interactive LMS & exam interface" },
      { label: "Application API", detail: "Django backend handling candidate & exam workflows" },
      { label: "Intelligence", detail: "Integrated AI features assisting learning workflows" },
      { label: "Persistence", detail: "Relational schema for courses, candidates & attempts" },
    ],
    challenge:
      "Managing end-to-end candidate journeys, structured course delivery, and online examinations within one unified platform.",
    solution:
      "Architected a unified Django + React platform combining candidate management, examination execution, and AI-assisted features.",
    accentGradient: "from-blue-600/30 via-indigo-900/20 to-[#121212]",
  },
  {
    id: "proplilly-web",
    number: "02",
    title: "Proplilly AI-Powered Enterprise Web Application",
    category: "Enterprise SaaS & MCP",
    tech: "Python, Django, React, AI, RBAC, MCP",
    techList: ["Python", "Django", "React", "AI", "RBAC", "MCP"],
    description:
      "A full-fledged enterprise web application featuring six different login roles, role-based access control, AI-powered capabilities and integrated Model Context Protocol functionality.",
    features: [
      "Six different login roles",
      "Role-Based Access Control",
      "Role-specific permissions",
      "AI-powered application features",
      "MCP integration across all six login roles",
      "Role-aware MCP functionality",
      "Enterprise workflows",
      "Full-stack application development",
    ],
    contributions: [
      "Engineered multi-role authentication and RBAC supporting six distinct login experiences",
      "Built the MCP integration layer spanning all six login roles so AI interactions remain role-aware",
      "Developed Django backend services and React frontend modules for complex enterprise workflows",
    ],
    architectureSummary:
      "Five-tier enterprise architecture routing six distinct login roles through RBAC into a role-aware Model Context Protocol (MCP) integration layer.",
    architectureLayers: [
      { label: "Six Login Roles", detail: "Dedicated role portals & tailored views" },
      { label: "Auth & RBAC", detail: "Strict permission & role boundary enforcement" },
      { label: "MCP Layer", detail: "Role-aware Model Context Protocol integration" },
      { label: "AI Capabilities", detail: "Context-aware enterprise AI workflows" },
    ],
    challenge:
      "Enterprise platforms with multiple user roles require strict permission isolation—especially when introducing AI capabilities across workflows.",
    solution:
      "Implemented a layered RBAC architecture paired with role-aware MCP integration across all six login roles.",
    accentGradient: "from-violet-600/30 via-blue-900/20 to-[#121212]",
  },
  {
    id: "proplilly-mobile",
    number: "03",
    title: "Proplilly Mobile Application",
    category: "Cross-Platform Mobile",
    tech: "React Native",
    techList: ["React Native"],
    description: "A mobile application developed for the Proplilly platform.",
    features: [
      "React Native mobile application development",
      "Cross-platform application experience",
      "Mobile application interface",
      "Integration with the Proplilly ecosystem",
    ],
    contributions: [
      "Developed the cross-platform mobile application using React Native for Android and iOS",
      "Designed clean mobile navigation and responsive screens aligned with the Proplilly ecosystem",
      "Connected mobile workflows with Proplilly backend services",
    ],
    architectureSummary:
      "Cross-platform React Native client integrating directly with Proplilly backend APIs for mobile-first operational access.",
    architectureLayers: [
      { label: "Mobile Client", detail: "React Native cross-platform UI & navigation" },
      { label: "API Bridge", detail: "REST connectivity to Proplilly backend" },
      { label: "Ecosystem Sync", detail: "Consistent state with Proplilly web platform" },
    ],
    challenge:
      "Extending the Proplilly enterprise platform into a responsive, reliable mobile experience.",
    solution:
      "Built a dedicated React Native mobile application tailored for mobile ergonomics and integrated with the core Proplilly ecosystem.",
    accentGradient: "from-cyan-600/30 via-slate-900/20 to-[#121212]",
  },
  {
    id: "ur-feedback",
    number: "04",
    title: "UR Feedback / Feedback Management System",
    category: "Auth & Workflow",
    tech: "Python, Django, Google Auth, QR",
    techList: ["Python", "Django", "Google Authentication", "QR Code Generation"],
    description:
      "A feedback management application with two different login experiences and Google authentication.",
    features: [
      "Two login experiences",
      "Google Authentication",
      "QR code generation",
      "Feedback management workflows",
      "Django backend",
    ],
    contributions: [
      "Built dual login experiences tailored to separate user journeys",
      "Integrated Google Authentication for frictionless OAuth sign-in",
      "Implemented dynamic QR code generation for rapid feedback collection",
    ],
    architectureSummary:
      "Django-powered feedback system combining OAuth authentication, dual-portal access, and automated QR code generation.",
    architectureLayers: [
      { label: "Access Layer", detail: "Dual login experiences + Google Authentication" },
      { label: "QR Engine", detail: "Dynamic QR code generation for feedback links" },
      { label: "Backend Core", detail: "Django feedback ingestion & management workflows" },
    ],
    challenge:
      "Lowering friction for feedback submission while maintaining separate administrative and participant login experiences.",
    solution:
      "Combined Google Authentication, two distinct login flows, and instant QR code generation on a Django backend.",
    accentGradient: "from-emerald-600/25 via-teal-900/20 to-[#121212]",
  },
  {
    id: "internal-chat-app",
    number: "05",
    title: "Internal Company Chat Application",
    category: "Communication & Support",
    tech: "Python, Django",
    techList: ["Python", "Django", "Chat Workflows"],
    description:
      "An internal company communication platform inspired by Freshdesk-style chat and support experiences.",
    features: [
      "Internal company communication",
      "Chat-based interface",
      "Conversation workflows",
      "Support-oriented functionality",
      "Centralized communication",
    ],
    contributions: [
      "Engineered an internal communication platform modeled on support-style conversation queues",
      "Built conversation workflows for tracking, routing, and resolving internal threads",
      "Centralized internal communication in a dedicated Django web application",
    ],
    architectureSummary:
      "Centralized Django communication system organizing internal messages into structured, support-style conversation workflows.",
    architectureLayers: [
      { label: "Chat UI", detail: "Support-inspired thread & conversation interface" },
      { label: "Workflow Engine", detail: "Django conversation routing & state tracking" },
      { label: "Central Store", detail: "Persistent message history & thread records" },
    ],
    challenge:
      "Scattered internal requests made it difficult for teams to track and resolve internal queries systematically.",
    solution:
      "Built an independent, centralized Django chat application inspired by Freshdesk-style support workflows.",
    accentGradient: "from-sky-600/25 via-indigo-900/20 to-[#121212]",
  },
  {
    id: "zoom-integration",
    number: "06",
    title: "Zoom Integration",
    category: "Third-Party API",
    tech: "Python, Django, Zoom API",
    techList: ["Python", "Django", "Zoom API", "REST APIs"],
    description: "Zoom integration into business application workflows.",
    features: [
      "Zoom API integration",
      "Meeting-related functionality",
      "Backend connectivity",
      "Third-party service integration",
    ],
    contributions: [
      "Integrated Zoom API endpoints directly into backend business application workflows",
      "Implemented meeting-related backend operations and lifecycle synchronization",
      "Built reliable API connectivity and error handling for third-party communication",
    ],
    architectureSummary:
      "Backend service adapter connecting core application workflows with Zoom REST APIs for automated meeting management.",
    architectureLayers: [
      { label: "App Trigger", detail: "Business workflow initiating meeting actions" },
      { label: "Integration Adapter", detail: "Backend Zoom API client & token handling" },
      { label: "External Service", detail: "Zoom API meeting lifecycle endpoints" },
    ],
    challenge:
      "Coordinating virtual meetings manually outside the business application created workflow friction.",
    solution:
      "Connected the application backend directly to the Zoom API so meeting operations happen inside existing workflows.",
    accentGradient: "from-blue-500/25 via-cyan-900/20 to-[#121212]",
  },
  {
    id: "payment-integration",
    number: "07",
    title: "Payment Integration System",
    category: "FinTech & Transactions",
    tech: "Backend APIs, Payment Gateway",
    techList: ["Backend APIs", "Payment Gateway", "Transaction Workflows"],
    description: "End-to-end payment integration within web application workflows.",
    features: [
      "Payment gateway integration",
      "Payment processing",
      "Backend API connectivity",
      "Transaction-related workflows",
    ],
    contributions: [
      "Implemented end-to-end payment gateway integration within web application checkout flows",
      "Engineered backend API connectivity for payment initiation, verification, and status handling",
      "Built reliable transaction-related workflows ensuring consistent application state updates",
    ],
    architectureSummary:
      "Secure backend transaction pipeline handling payment initiation, gateway verification, and application state reconciliation.",
    architectureLayers: [
      { label: "Checkout Flow", detail: "Frontend payment initiation & status UI" },
      { label: "Transaction API", detail: "Backend order & payment verification endpoints" },
      { label: "Payment Gateway", detail: "External gateway processing & callbacks" },
    ],
    challenge:
      "Ensuring reliable, verifiable payment processing synchronized with internal application records.",
    solution:
      "Built an end-to-end payment integration pipeline connecting frontend flows, backend verification APIs, and the payment gateway.",
    accentGradient: "from-purple-600/25 via-fuchsia-900/20 to-[#121212]",
  },
  {
    id: "erp-management-system",
    number: "08",
    title: "ERP Management System",
    category: "Enterprise Resource Planning",
    tech: "Python, Django, PHP, SQL",
    techList: ["Python", "Django", "PHP", "SQL", "Database Optimization"],
    description:
      "An enterprise resource planning application with interconnected business modules.",
    features: [
      "Vendor management",
      "Sales management",
      "Employee management",
      "Lead management",
      "Database relationships",
      "Backend integrations",
      "Application optimization",
    ],
    contributions: [
      "Developed interconnected ERP modules covering Vendor, Sales, Employee, and Lead management",
      "Designed normalized database relationships across core business entities",
      "Optimized SQL queries and application logic for responsive enterprise operations",
    ],
    architectureSummary:
      "Modular enterprise resource planning architecture unifying Vendor, Sales, Employee, and Lead data models under optimized relational queries.",
    architectureLayers: [
      { label: "Business Modules", detail: "Vendor, Sales, Employee & Lead management" },
      { label: "Integration Bus", detail: "Backend integrations & external lead sync" },
      { label: "Data Layer", detail: "Normalized SQL relationships & query optimization" },
    ],
    challenge:
      "Disconnected operational data across vendors, sales, employees, and leads slowed down enterprise decision-making.",
    solution:
      "Built and optimized interconnected ERP modules with clean relational database design and integrated backend workflows.",
    accentGradient: "from-indigo-600/25 via-blue-900/20 to-[#121212]",
  },
];

export const ADDITIONAL_CONTRIBUTIONS = [
  "Magic-link authentication",
  "OTP verification",
  "Firebase notifications",
  "Email integrations",
  "Google Ads lead integration with ERP",
  "REST API development",
  "SaaS application development",
  "Authentication and notification workflows",
];
