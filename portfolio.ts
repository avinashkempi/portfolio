// portfolio.ts
// Single source of truth for Avinash Ashok Kempi's portfolio website.
// The print-friendly résumé is used until the optional PDF is present.

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: "github" | "linkedin" | "mail" | "phone" | "globe";
}

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export interface Capability {
  id: string;
  slug: string;
  title: string;
  description: string;
  tech: string[];
  status: "active" | "production";
}

export interface ProjectArchitecture {
  clients: string[];
  runtime: string[];
  data: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "personal" | "hackathon" | "enterprise";
  featured: boolean;
  company?: string;
  period: string;
  status: "live" | "production" | "shipped";
  summary: string;
  impact: string[];
  techStack: string[];
  architecture: ProjectArchitecture;
  links?: {
    live?: string;
    github?: string;
    playStore?: string;
  };
}

export interface Hackathon {
  participation: "competitor" | "mentor";
  outcome: "finalist" | "winner" | "participant";
  id: string;
  name: string;
  organizer: string;
  role: string;
  badge: string;
  date?: string;
  team?: string;
  projectTitle?: string;
  projectUrl?: string;
  description: string;
  techStack: string[];
}

export interface ExperienceItem {
  version: string;
  company: string;
  role: string;
  practice?: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  techStack: string[];
}

export interface AwardOrCertification {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  type: "award" | "certification" | "leadership" | "community";
  description: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  score?: string;
}

export interface ContactIntent {
  id: "P1" | "P2" | "P3";
  label: string;
  description: string;
  replySla: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    firstName: string;
    headline: string;
    roles: string[];
    location: string;
    timezone: string;
    statusText: string;
    email: string;
    phone: string;
    resumeUrl: string;
    githubUsername: string;
    valueProposition: string;
    socials: SocialLink[];
    proofMetrics: ProofMetric[];
  };
  about: {
    paragraphs: string[];
    capabilities: Capability[];
  };
  projects: Project[];
  hackathons: Hackathon[];
  experience: ExperienceItem[];
  awardsAndCertifications: AwardOrCertification[];
  education: EducationItem[];
  techStack: {
    manifestVersion: string;
    categories: {
      coreStack: string[];
      languages: string[];
      frontend: string[];
      backendAndData: string[];
      aiAndAgents: string[];
      cloudAndTooling: string[];
    };
    peerNote: string;
  };
  contactIntents: ContactIntent[];
}

export const portfolioData: PortfolioData = {
  profile: {
    name: "Avinash Ashok Kempi",
    firstName: "Avinash",
    headline: "Full Stack Developer · AI Engineer · Senior Consultant",
    roles: [
      "Full Stack Developer",
      "AI Engineer",
      "Senior Consultant (FDE)",
      "8+ Years Experience",
    ],
    location: "Bengaluru, India",
    timezone: "Asia/Kolkata",
    statusText: "Bengaluru, India · Open to impactful engineering & AI collaborations",
    email: "avinash.kempi@gmail.com",
    phone: "+91 8123799448",
    resumeUrl: "/Avinash-Kempi-Resume.pdf", // TODO: place resume PDF in /public
    githubUsername: "avinashkempi",
    valueProposition:
      "I architect scalable full-stack web and mobile systems, robust Node.js APIs, and production-ready AI agent workflows — from enterprise platforms serving global brands to apps used daily by 500+ real-world users.",
    socials: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/avinashkempi/",
        handle: "in/avinashkempi",
        icon: "linkedin",
      },
      {
        label: "GitHub",
        href: "https://github.com/avinashkempi",
        handle: "@avinashkempi",
        icon: "github",
      },
      {
        label: "Email",
        href: "mailto:avinash.kempi@gmail.com",
        handle: "avinash.kempi@gmail.com",
        icon: "mail",
      },
      {
        label: "WhatElse Demo",
        href: "https://whatelse-0tc.pages.dev/",
        handle: "whatelse-0tc.pages.dev",
        icon: "globe",
      },
    ],
    proofMetrics: [
      {
        value: "8+ Years",
        label: "Enterprise Engineering",
        detail: "Deloitte, Epsilon & Accenture",
      },
      {
        value: "500+ Users",
        label: "Production Mobile App",
        detail: "SGV School live on Play Store",
      },
      {
        value: "3× Winner",
        label: "Extra-Miler Award",
        detail: "Technical leadership & delivery",
      },
      {
        value: "95% Cut",
        label: "Codebase Lint Issues",
        detail: "CI/CD quality gates & refactoring",
      },
    ],
  },

  about: {
    paragraphs: [
      "I am a Full Stack Developer and AI Engineer based in Bengaluru with over 8 years of experience building enterprise-grade web applications, cross-platform mobile apps, and AI-integrated systems. Currently a Senior Consultant and Forward Deployed Engineer at Deloitte, I focus on scalable full-stack architecture and enterprise AI agent solutions.",
      "Previously at Epsilon and Accenture, I led frontend and MERN architectures for global pharmaceutical, financial, and retail loyalty brands. Outside enterprise consulting, I build end-to-end products—including a production school management mobile app serving 500+ daily users and voice-first multi-agent workflows.",
    ],
    capabilities: [
      {
        id: "cap-fullstack",
        slug: "full-stack-web",
        title: "Scalable Enterprise Systems",
        description:
          "High-performance MERN and Angular architectures, reusable component libraries, performance refactoring, and strict CI/CD quality gates.",
        tech: ["React", "Node.js", "TypeScript", "Angular", "MongoDB"],
        status: "production",
      },
      {
        id: "cap-ai",
        slug: "ai-agents",
        title: "Generative AI & Multi-Agent Workflows",
        description:
          "Voice-first AI applications, multi-agent orchestration, prompt engineering, and AI-driven development pipelines built for real-world use.",
        tech: ["LangChain", "AI Agents", "MCP / A2A", "Groq API", "AWS Bedrock"],
        status: "active",
      },
      {
        id: "cap-mobile",
        slug: "mobile-production",
        title: "End-to-End Mobile Products",
        description:
          "Cross-platform React Native applications owned across the full lifecycle—from UI/UX and backend APIs to Firebase notifications and Play Store releases.",
        tech: ["React Native", "Expo", "Express.js", "Firebase", "Render"],
        status: "production",
      },
      {
        id: "cap-leadership",
        slug: "tech-leadership",
        title: "Mentorship & Agile Delivery",
        description:
          "Technical leadership across 20-member delivery tracks, Scrum Master facilitation, junior developer mentorship, and guiding hackathon teams to victory.",
        tech: ["System Design", "Scrum", "Code Reviews", "CI/CD", "Mentoring"],
        status: "active",
      },
    ],
  },

  projects: [
    {
      id: "sgv-school-app",
      title: "SGV School Mobile App",
      subtitle: "Production school management platform for 500+ active users",
      category: "personal",
      featured: true,
      company: "Personal / SGV School",
      period: "Sep 2025 – Present",
      status: "production",
      summary:
        "Designed, built, and deployed a full-scale school management mobile application from scratch, actively used in daily operations by over 500 students and staff across campuses.",
      impact: [
        "Owned the complete lifecycle: architecture, UI/UX, Node.js backend, push notifications, and Google Play Store deployment.",
        "Shipped core modules including attendance tracking, fee management, exam reporting, and a 'Vibes' campus showcase feed.",
        "Currently refactoring the single-school production codebase into a multi-tenant SaaS school management platform.",
      ],
      techStack: [
        "React Native",
        "Expo",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Firebase",
        "Render",
      ],
      architecture: {
        clients: ["React Native (Expo)"],
        runtime: ["Node.js", "Express.js", "Firebase Cloud Messaging"],
        data: ["MongoDB Atlas"],
      },
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.sgvschool.app",
      },
    },
    {
      id: "whatelse",
      title: "WhatElse",
      subtitle: "Voice-first multi-agent orchestration web app",
      category: "hackathon",
      featured: true,
      company: "Scaler X Wispr Flow Hackathon",
      period: "2026",
      status: "live",
      summary:
        "Built a voice-first multi-agent orchestration application that converts natural spoken input into structured freelancer-client requirements and categorized workflows.",
      impact: [
        "Engineered a freelancer-client requirement-gathering agent with audio-driven workflow categorization.",
        "Combined low-latency LLM inference via Groq API with LangChain agent orchestration and Neon Postgres persistence.",
        "Deployed a responsive frontend on Cloudflare Pages for real-time voice-to-workflow interaction.",
      ],
      techStack: [
        "React",
        "Vite",
        "Python",
        "LangChain",
        "Groq API",
        "PostgreSQL",
        "Cloudflare Pages",
      ],
      architecture: {
        clients: ["React + Vite"],
        runtime: ["Python", "LangChain", "Groq API"],
        data: ["Neon Postgres"],
      },
      links: {
        live: "https://whatelse-0tc.pages.dev/",
      },
    },
    {
      id: "agco-shopfloor",
      title: "AGCO Shopfloor Management System",
      subtitle: "Enterprise multi-unit operations & issue tracking platform",
      category: "enterprise",
      featured: true,
      company: "Deloitte",
      period: "Jun 2025 – Present",
      status: "production",
      summary:
        "Architected and built a shopfloor management system to streamline team operations, issue tracking, and workflow coordination across multiple manufacturing units.",
      impact: [
        "Delivered a scalable, feature-rich enterprise application under strict delivery timelines.",
        "Handled complex multi-unit workflow requirements, positioning the product as a standout among similar internal tools.",
      ],
      techStack: ["React", "Node.js", "Express.js", "MongoDB", "TypeScript"],
      architecture: {
        clients: ["React"],
        runtime: ["Node.js", "Express.js"],
        data: ["MongoDB"],
      },
    },
    {
      id: "ai-interview-coach",
      title: "AI Interview Coach",
      subtitle: "Full-stack AI interview preparation web app",
      category: "personal",
      featured: false,
      company: "Personal Project",
      period: "Oct 2026",
      status: "live",
      summary:
        "Full-stack AI-powered interview coaching platform designed to help engineers practice structured responses and receive targeted feedback.",
      impact: [
        "Architected separate frontend and backend deployments with production CORS and API security configurations.",
        "Deployed frontend on Vercel and backend services on Render.",
      ],
      techStack: ["React", "Node.js", "Generative AI", "Vercel", "Render"],
      architecture: {
        clients: ["React (Vercel)"],
        runtime: ["Node.js API (Render)", "LLM API"],
        data: ["MongoDB"],
      },
    },
    {
      id: "citi-bank-loyalty",
      title: "CITI Bank Loyalty Platform",
      subtitle: "Customer-facing enterprise financial loyalty experience",
      category: "enterprise",
      featured: false,
      company: "Epsilon",
      period: "Aug 2024 – Jun 2025",
      status: "production",
      summary:
        "Built a high-scale customer-facing loyalty platform focused on frontend performance, scalability, and consistent user experience.",
      impact: [
        "Contributed across multiple modules and third-party integrations across parallel development tracks.",
        "Maintained strict UI consistency and smooth release coordination.",
      ],
      techStack: ["Angular", "TypeScript", "RxJS", "SCSS"],
      architecture: {
        clients: ["Angular"],
        runtime: ["RESTful APIs"],
        data: ["Enterprise Loyalty Backend"],
      },
    },
    {
      id: "horizon-pharma-amgen",
      title: "Horizon Pharma (Amgen) Brand Platforms",
      subtitle: "Reusable MERN architecture for high-revenue pharma brands",
      category: "enterprise",
      featured: false,
      company: "Epsilon",
      period: "May 2022 – Aug 2024",
      status: "production",
      summary:
        "Led frontend and full-stack development across multiple pharmaceutical brand websites for a 20-member engineering team.",
      impact: [
        "Built reusable component libraries that accelerated multi-brand delivery and ensured responsive consistency.",
        "Executed performance refactoring to minimize initial load times and optimize rendering cycles.",
        "Earned the 'Extra-Miler' Award three times for consistent high-impact technical leadership.",
      ],
      techStack: ["React", "Node.js", "Express.js", "MongoDB", "Crownpeak CMS"],
      architecture: {
        clients: ["React", "Reusable Component Library"],
        runtime: ["Node.js", "Express.js", "Crownpeak CMS"],
        data: ["MongoDB"],
      },
    },
    {
      id: "trade-operating-system",
      title: "Trade Operating & Processing System",
      subtitle: "High-volume financial trade validation & enrichment",
      category: "enterprise",
      featured: false,
      company: "Accenture",
      period: "Jul 2020 – Dec 2021",
      status: "shipped",
      summary:
        "Developed a high-volume financial trade processing platform to validate and enrich transaction data efficiently for global financial clients.",
      impact: [
        "Delivered reliable, performant transaction validation workflows under strict enterprise quality standards.",
        "Recognized by leadership for strong technical contributions and consistent delivery.",
      ],
      techStack: ["React", "Node.js", "Express.js", "MongoDB"],
      architecture: {
        clients: ["React"],
        runtime: ["Node.js", "Express.js"],
        data: ["MongoDB"],
      },
    },
    {
      id: "lease-management-payment",
      title: "Lease Management & Payment Platform",
      subtitle: "Automated real estate lease & payment workflows",
      category: "enterprise",
      featured: false,
      company: "Accenture",
      period: "Nov 2018 – Jun 2020",
      status: "shipped",
      summary:
        "Built a real estate lease management application featuring automated payment tracking and administrative workflow tools.",
      impact: [
        "Reduced bundle size and initial load times through targeted frontend optimization.",
        "Decreased codebase linting issues by nearly 95% by introducing strict CI/CD quality gates.",
        "Served as Scrum Master to facilitate agile ceremonies and streamline sprint delivery.",
      ],
      techStack: ["React", "Redux", "JavaScript", "CI/CD"],
      architecture: {
        clients: ["React", "Redux"],
        runtime: ["RESTful APIs"],
        data: ["Enterprise DB"],
      },
    },
    {
      id: "caltex-rewards",
      title: "Caltex Rewards",
      subtitle: "Critical-phase recovery for retail loyalty platform",
      category: "enterprise",
      featured: false,
      company: "Epsilon",
      period: "Dec 2021 – Mar 2022",
      status: "shipped",
      summary:
        "Stepped into a high-pressure recovery phase to stabilize and deliver a customer-facing loyalty platform.",
      impact: [
        "Led the team through critical delivery blockers to achieve on-time launch.",
        "Awarded the 'Extra-Miler' Award for problem-solving and leadership under pressure.",
      ],
      techStack: ["JavaScript", "jQuery", "HTML5", "CSS3"],
      architecture: {
        clients: ["JavaScript", "jQuery"],
        runtime: ["RESTful APIs"],
        data: ["Enterprise Loyalty Backend"],
      },
    },
    {
      id: "innovation-portal-fed",
      title: "Innovation Portal & FED Modernization",
      subtitle: "Internal ideation ranking tool & Angular-to-React migration",
      category: "enterprise",
      featured: false,
      company: "Epsilon",
      period: "Mar 2022 – May 2022",
      status: "shipped",
      summary:
        "Built an internal platform to submit and rank innovation ideas across teams, and refactored the legacy Angular FED portal to modern React.",
      impact: [
        "Modernized legacy frontend architecture to React for better maintainability and developer velocity.",
        "Enabled structured cross-team innovation tracking and voting.",
      ],
      techStack: ["React", "Node.js", "Express.js", "MongoDB"],
      architecture: {
        clients: ["React"],
        runtime: ["Node.js", "Express.js"],
        data: ["MongoDB"],
      },
    },
  ],

  hackathons: [
    {
      id: "deloitte-mind-and-machine",
      name: "Mind & Machine AI Hackathon",
      organizer: "Deloitte",
      participation: "competitor",
      outcome: "finalist",
      role: "Finalist",
      badge: "Finalist · Enterprise AI",
      date: "Apr 2026",
      team: "AI Chemists (T&T)",
      description:
        "Selected as a finalist at Deloitte's Mind & Machine AI Hackathon at RMZ Ecoworld, Bengaluru, for designing and building an innovative enterprise AI Agent solution.",
      techStack: ["AI Agents", "Generative AI", "Python", "React", "Prompt Engineering"],
    },
    {
      id: "scaler-wispr-flow",
      name: "Scaler X Wispr Flow Hackathon",
      organizer: "Scaler × Wispr Flow",
      participation: "competitor",
      outcome: "finalist",
      role: "Builder",
      badge: "Finalist · Shipped Live",
      date: "2026",
      projectTitle: "WhatElse",
      projectUrl: "https://whatelse-0tc.pages.dev/",
      description:
        "Built and shipped WhatElse — a voice-first multi-agent orchestration web app that turns natural audio into structured freelancer-client requirements and categorized workflows.",
      techStack: ["React", "Vite", "Python", "LangChain", "Groq API", "Neon Postgres"],
    },
    {
      id: "hackplosion-mentor",
      name: "Hackplosion Hackathon",
      organizer: "College Hackathon",
      participation: "mentor",
      outcome: "winner",
      role: "Winning Mentor",
      badge: "1st Place Mentor",
      description:
        "Mentored a college student engineering team from architecture and scoping through final demo delivery, guiding them to a 1st-place victory.",
      techStack: ["System Architecture", "Full-Stack Mentoring", "Product Scoping"],
    },
  ],

  experience: [
    {
      version: "v3.0",
      company: "Deloitte",
      role: "Senior Consultant · Forward Deployed Engineer (FDE)",
      practice: "Technology & Transformation (EAD / PDI)",
      location: "Bengaluru, India",
      period: "Jun 2025 – Present",
      current: true,
      summary:
        "Architecting scalable full-stack enterprise applications and AI agent solutions for global clients.",
      highlights: [
        "Architect and deploy full-stack features focused on high-performance enterprise scalability.",
        "Led a comprehensive codebase overhaul by implementing a modular library of reusable components, ensuring UI consistency and reducing technical debt.",
        "Finalist in Deloitte's 'Mind & Machine' AI Hackathon for innovative AI Agent development.",
        "Mentored a college team in the 'Hackplosion' Hackathon, leading them to a 1st-place victory.",
      ],
      techStack: ["React", "Node.js", "TypeScript", "MongoDB", "AI Agents", "AWS Bedrock"],
    },
    {
      version: "v2.0",
      company: "Epsilon",
      role: "Senior Developer",
      location: "Bengaluru, India",
      period: "Dec 2021 – Jun 2025",
      summary:
        "Led frontend and full-stack MERN/Angular delivery for high-revenue pharmaceutical and retail loyalty platforms.",
      highlights: [
        "Spearheaded development for a high-revenue pharmaceutical brand (Horizon Pharma / Amgen), building reusable component libraries for a 20-member team.",
        "Executed performance-driven refactoring that minimized initial load times and optimized rendering cycles.",
        "Received the quarterly 'Extra-Miler' Award three times for technical leadership and exceeding delivery milestones.",
        "Mentored 5+ junior developers and led the workplace 'Fun Crew' to elevate team culture and engagement.",
      ],
      techStack: ["React", "Angular", "Node.js", "Express.js", "MongoDB", "RxJS", "Crownpeak"],
    },
    {
      version: "v1.0",
      company: "Accenture",
      role: "Senior Software Engineer",
      location: "Bengaluru, India",
      period: "Nov 2018 – Dec 2021",
      summary:
        "Engineered modular enterprise financial and real-estate applications while serving as Scrum Master.",
      highlights: [
        "Developed enterprise-level modular React and Angular applications for global financial clients.",
        "Served as Scrum Master, facilitating agile ceremonies and optimizing sprint delivery timelines.",
        "Reduced linting issues by 95% through systematic refactoring and strict CI/CD quality gates.",
        "Formally commended by executive leadership for technical excellence and setting team performance benchmarks.",
      ],
      techStack: ["React", "Angular", "Redux", "Node.js", "MongoDB", "CI/CD"],
    },
    {
      version: "ops",
      company: "Ashok Kempi Institutions (SGV School)",
      role: "Director & Technology Lead",
      location: "Belagavi District, Karnataka",
      period: "Ongoing",
      summary:
        "Directing operations and digital transformation across two school campuses serving 350–500+ students.",
      highlights: [
        "Built and launched the production SGV School mobile application and school website.",
        "Organized 'Anveeksha AI', an educational AI seminar introducing students and teachers to practical AI concepts.",
      ],
      techStack: ["React Native", "Node.js", "Vercel", "Product Strategy"],
    },
  ],

  awardsAndCertifications: [
    {
      id: "extra-miler",
      title: "3× 'Extra-Miler' Award Winner",
      issuer: "Epsilon",
      date: "2021 – 2025",
      type: "award",
      description:
        "Awarded three times for exceptional technical leadership, critical project recovery, and exceeding delivery milestones.",
    },
    {
      id: "aws-dva",
      title: "AWS Certified Developer – Associate (DVA-C02)",
      issuer: "Amazon Web Services",
      date: "Nov 2026",
      type: "certification",
      description:
        "Validated expertise in developing, deploying, and debugging cloud-native applications on AWS.",
    },
    {
      id: "ai-expert",
      title: "AI Expert Certified",
      issuer: "Certified AI Program",
      type: "certification",
      description:
        "Formally certified in advanced Generative AI implementation, architecture, and theory.",
    },
    {
      id: "kaggle-ai-agents",
      title: "5-Day AI Agents Intensive",
      issuer: "Google / Kaggle",
      date: "Jun 2026",
      type: "certification",
      description:
        "Built multi-agent systems using Agent Development Kit (ADK), Model Context Protocol (MCP), and Agent2Agent (A2A).",
    },
    {
      id: "fun-crew",
      title: "Fun Crew Lead",
      issuer: "Epsilon",
      type: "leadership",
      description:
        "Led workplace culture and team engagement initiatives across engineering teams.",
    },
  ],

  education: [
    {
      degree: "Bachelor of Technology (BTech)",
      field: "Mechanical Engineering",
      institution: "PES University (PESIT)",
      location: "Bengaluru, India",
      period: "2014 – 2018",
      score: "8.1 CGPA",
    },
  ],

  techStack: {
    manifestVersion: "8.0.0",
    categories: {
      coreStack: ["MongoDB", "Express.js", "React.js", "React Native", "Node.js"],
      languages: ["JavaScript (ES6+)", "TypeScript", "Python", "HTML5", "CSS3", "SCSS"],
      frontend: [
        "Redux",
        "Axios",
        "RxJS",
        "Angular (2+)",
        "Expo",
        "Bootstrap",
        "PrimeNG",
        "Ignite UI",
        "jQuery",
      ],
      backendAndData: [
        "Mongoose",
        "RESTful APIs",
        "PostgreSQL (Neon)",
        "MongoDB Atlas",
        "Embedded JavaScript (EJS)",
      ],
      aiAndAgents: [
        "AI Agents",
        "Generative AI",
        "Prompt Engineering",
        "LangChain",
        "MCP",
        "A2A",
        "ADK",
        "Groq API",
        "Ollama",
        "AWS Bedrock",
      ],
      cloudAndTooling: [
        "AWS (EC2, S3, Bedrock)",
        "Vite",
        "Webpack",
        "Parcel",
        "Babel",
        "Playwright",
        "PyTest",
        "Git",
        "GitHub Actions",
        "Vercel",
        "Render",
        "Cloudflare Pages",
        "Crownpeak CMS",
      ],
    },
    peerNote:
      "I choose tools for clarity and longevity: TypeScript and React/React Native across web and mobile, Node.js and Python for APIs and AI agent orchestration, and pragmatic cloud deployments that stay fast and maintainable.",
  },

  contactIntents: [
    {
      id: "P1",
      label: "Engineering / Tech Leadership",
      description: "Senior Full-Stack, Frontend Architecture, or FDE roles",
      replySla: "Usually replies within 24 hours",
    },
    {
      id: "P2",
      label: "AI / Product Collaboration",
      description: "Multi-agent workflows, hackathons, or product builds",
      replySla: "Usually replies within 24 hours",
    },
    {
      id: "P3",
      label: "Just Saying Hi",
      description: "Mentorship, tech talks, or general networking",
      replySla: "Usually replies within a couple of days",
    },
  ],
};
