export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  roleBadge: string;
  featured: boolean;
  description: string;
  highlights: string[];
  impact: string;
  techStack: string[];
  metricsNote?: string;
  repoUrl?: string;
  repoVisibility?: "Public" | "Private";
}

export interface MiniProject {
  id: string;
  title: string;
  technologies: string[];
  description: string;
  highlights: string[];
  impact: string;
  repoUrl: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  details?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  role: string;
  description: string;
  tag: string;
}

export interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  issueDate: string;
  category:
    | "Google Cloud & Agents"
    | "Generative AI & LLMs"
    | "Prompt Engineering"
    | "Databases, Workshops & Competitions";
  credentialId?: string;
  verificationUrl: string;
}

export const SPLINE_SCENE_URL = "";

export const PROFILE = {
  logo: "FAROOK",
  greeting: "HELLO, I'M",
  name: "SHAIK FAROOK",
  role: "AI & ML STUDENT | SOFTWARE DEVELOPER",
  heroDescription:
    "I build practical software applications and AI-powered solutions, exploring the intersection of intelligent systems, product development, and technology.",
  summary:
    "I am a second-year B.Tech student specializing in Computer Science and Engineering (Artificial Intelligence and Machine Learning). I enjoy designing and building practical software, intelligent applications, and clean user experiences—exploring AI engineering, Android development, full-stack web technologies, and Google Cloud.",
  location: "Chilakaluripet, Palnadu, Andhra Pradesh, India",
  educationShort: "B.Tech – CSE (AI & ML)",
  expectedGraduation: "2029",
  cgpa: "8.13/10",
  email: "skfarook0203@gmail.com",
  phone: "+91 9392782423",
  github: "https://github.com/skfarook0203",
  linkedin: "https://www.linkedin.com/in/skfarook0203",
  firstPortfolio: "https://shaik-farook-portfolio.ai.studio",
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages & systems",
    items: ["C", "Python", "JavaScript", "Kotlin"],
  },
  {
    id: "web",
    title: "Web Development",
    subtitle: "Frontend interfaces & UI",
    items: ["HTML", "CSS", "React (basic)", "TypeScript"],
  },
  {
    id: "android",
    title: "Android Development",
    subtitle: "Modern native mobile",
    items: ["Kotlin", "Jetpack Compose", "Material 3", "Navigation Compose"],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    subtitle: "APIs, ORM & persistence",
    items: ["FastAPI", "SQLAlchemy", "SQLite", "MySQL fundamentals"],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    subtitle: "AI-assisted workflow & VCS",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Antigravity",
      "Google AI Studio",
      "Claude Code",
      "Microsoft 365",
    ],
  },
  {
    id: "concepts",
    title: "Core Concepts",
    subtitle: "Architecture & intelligence",
    items: [
      "Generative AI & LLM fundamentals",
      "Prompt design",
      "API integration",
      "Data structures",
      "Problem solving",
      "Clean Architecture",
      "MVVM",
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "smartrank-ai",
    title: "SmartRank AI",
    subtitle: "AI-Powered Location-Aware Discovery and Ranking",
    roleBadge: "Android Application Prototype · Built with Hackathon Team (5 Members)",
    featured: true,
    description:
      "Our hackathon team identified the difficulty users face when finding relevant local services because information is scattered across platforms and generic search results often lack context. Together, we developed SmartRank AI—an AI-powered discovery application that helps users find and compare services based on their requirements and location.",
    highlights: [
      "Collaborated as a five-member hackathon team across project planning, product architecture, and AI-assisted implementation.",
      "Discovery workflow: query input, requirement understanding, candidate discovery, ranking, and results presentation.",
      "Multi-factor ranking: keyword relevance 40%, ratings 35%, geographic proximity 25%.",
      "Haversine formula for geographic distance calculation.",
      "FastAPI backend architecture prepared; integration planned for a later phase.",
    ],
    impact:
      "Aims to simplify local service discovery and provide transparent, context-aware recommendations. Establishes a foundation for feedback-driven ranking improvements.",
    techStack: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Clean Architecture",
      "MVVM",
      "Coroutines",
      "Flow",
      "Navigation Compose",
      "Google Play Services Location",
      "FastAPI (Planned)",
    ],
  },
  {
    id: "tokenguard-ai",
    title: "TokenGuard AI",
    subtitle: "LLM Cost Optimization and Profit Protection",
    roleBadge: "B2B SaaS MVP",
    featured: true,
    description:
      "Conceptualized an AI usage-cost management platform to help businesses understand and manage their LLM API expenses through customer-level cost visibility, model usage analysis, and cost-control capabilities.",
    highlights: [
      "Architecture incorporating API proxy, cost attribution, model analytics, caching, model routing, savings tracking, and margin guardrails.",
      "Pytest: five backend tests passed; frontend production build completed.",
      "PostgreSQL integration, provider integrations, and production validation remain outstanding.",
    ],
    impact:
      "Aims to improve AI expenditure visibility and supports cost-monitoring and profitability decisions. No measured savings or production impact are claimed.",
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite (Local)",
      "Pytest",
    ],
    repoUrl: "https://github.com/skfarook0203/TokenGuard-AI",
    repoVisibility: "Private",
  },
  {
    id: "docverify",
    title: "DocVerify",
    subtitle: "AI-Assisted Media Authenticity Analysis",
    roleBadge: "Website Prototype · Built Using Base44",
    featured: false,
    description:
      "Created a prototype concept for analyzing submitted image, audio, and video files and presenting findings in a downloadable report.",
    highlights: [
      "Planned media submission, analysis presentation, and report generation workflow.",
      "Developed the website prototype using Base44.",
      "Focused on organizing and presenting media-analysis output through a clear user workflow.",
    ],
    impact:
      "Demonstrates a workflow for reviewing and sharing media-analysis results. Accuracy and performance have not been independently validated.",
    techStack: ["Base44", "Media Analysis Workflow", "Report Generation"],
  },
];

export const PYTHON_MINI_PROJECTS: MiniProject[] = [
  {
    id: "bmi-calculator",
    title: "Advanced BMI Calculator",
    technologies: ["Python", "Tkinter", "SQLite3", "Matplotlib"],
    description:
      "Desktop application for recording and reviewing BMI measurements with named user profiles, SQLite storage, CSV export, and Matplotlib trend charts.",
    highlights: [
      "Named user profiles with persistent SQLite measurement history",
      "CSV export functionality & Matplotlib trend visualization",
    ],
    impact: "Helps organize measurement records and view changes over time.",
    repoUrl:
      "https://github.com/skfarook0203/OIBSIP/tree/main/Python-Task2-BMI%20Calculator",
  },
  {
    id: "password-generator",
    title: "Random Password Generator",
    technologies: ["Python", "Tkinter", "secrets", "pyperclip"],
    description:
      "Desktop utility with configurable password generation, cryptographic randomness via Python's secrets module, strength feedback, and clipboard copy.",
    highlights: [
      "Cryptographically secure generation using Python's secrets module",
      "Configurable options, strength indicator, and clipboard support",
    ],
    impact: "Provides convenient password generation with basic strength feedback.",
    repoUrl:
      "https://github.com/skfarook0203/OIBSIP/tree/main/Python-Task3-Random%20Password%20Generator",
  },
  {
    id: "weather-app",
    title: "Real-Time Weather Application",
    technologies: ["Python", "Tkinter", "OpenWeatherMap API", "Pillow"],
    description:
      "Desktop weather application with current conditions, forecasts, unit conversion, and location lookup. Repository includes an 11-test suite.",
    highlights: [
      "OpenWeatherMap API integration with forecast & unit conversion",
      "Tkinter GUI with Pillow weather visuals & 11-test suite",
    ],
    impact: "Combines weather information and basic forecast features in a desktop app.",
    repoUrl:
      "https://github.com/skfarook0203/OIBSIP/tree/main/Python-Task4-Basic%20Weather%20App",
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: "btech",
    degree:
      "B.Tech – Computer Science and Engineering (Artificial Intelligence and Machine Learning)",
    institution: "KKR & KSR Institute of Technology and Sciences",
    period: "Second Year · Expected Graduation: 2029",
    score: "CGPA: 8.13/10",
  },
  {
    id: "intermediate",
    degree: "Intermediate – BIEAP",
    institution: "Sri Chaitanya Junior College",
    period: "Higher Secondary",
    score: "92.0%",
  },
  {
    id: "ssc",
    degree: "SSC",
    institution: "Sai Vikas High School",
    period: "Secondary School",
    score: "92.88%",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "hackpradesh-2026",
    title: "HackPradesh 2026",
    role: "Participant · 5-Member Hackathon Team",
    description:
      "Participated alongside my five-member hackathon team. Together, our team built and presented SmartRank AI.",
    tag: "Hackathon Participation",
  },
  {
    id: "innovation-summit",
    title: "College Innovation Summit",
    role: "Team Presenter · SmartRank AI",
    description:
      "Presented SmartRank AI—built by our hackathon team—at the college Innovation Summit.",
    tag: "Project Presentation",
  },
];

export const CERTIFICATION_PROVIDERS = [
  "Google",
  "Coursera",
  "Credly",
  "Microsoft",
  "MongoDB",
  "Unstop",
  "Be10x",
  "IICT Skill House",
  "ANDRO AI",
  "Karma Enterprises",
] as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 1,
    title: "Rack It Up (Top 10)",
    issuer: "Karma Enterprises",
    issueDate: "Dec 2026",
    category: "Databases, Workshops & Competitions",
    credentialId: "RIU2601124N22Z3",
    verificationUrl:
      "https://rackitup.karmaenterprises.tech/certificate/RIU2601124N22Z3",
  },
  {
    id: 2,
    title: "Rack It Up (Top 5)",
    issuer: "Karma Enterprises",
    issueDate: "Dec 2026",
    category: "Databases, Workshops & Competitions",
    credentialId: "RIU260176WRXFG3",
    verificationUrl:
      "https://rackitup.karmaenterprises.tech/certificate/RIU260176WRXFG3",
  },
  {
    id: 3,
    title: "Google for Education Certifications",
    issuer: "Google",
    issueDate: "Dec 2026",
    category: "Databases, Workshops & Competitions",
    verificationUrl:
      "https://www.linkedin.com/in/skfarook0203/overlay/Certifications/678183055/treasury/?profileId=ACoAAFvD_7kBsWWaqN0DRQL-aompyqzr1PjsTv0",
  },
  {
    id: 4,
    title: "Certificate of Participation in Quiz of ChatGPT AI QuizOff",
    issuer: "Unstop",
    issueDate: "Nov 2026",
    category: "Databases, Workshops & Competitions",
    credentialId: "bca97c78-523a-4b53-ad83-9ae12f765e55",
    verificationUrl:
      "https://unstop.com/certificate-preview/bca97c78-523a-4b53-ad83-9ae12f765e55",
  },
  {
    id: 5,
    title: "Certificate of Participation in ChatGPT AI QuizOff",
    issuer: "Unstop",
    issueDate: "Nov 2026",
    category: "Databases, Workshops & Competitions",
    credentialId: "2c1fa9a7-775e-4210-982d-9bcef850fabf",
    verificationUrl:
      "https://unstop.com/certificate-preview/2c1fa9a7-775e-4210-982d-9bcef850fabf",
  },
  {
    id: 6,
    title: "From Relational Model (SQL) to MongoDBs Document Model",
    issuer: "MongoDB",
    issueDate: "Nov 2026",
    category: "Databases, Workshops & Competitions",
    verificationUrl:
      "https://www.credly.com/badges/034d2831-04e8-4762-aa05-b65323465ea2/linked_in_profile",
  },
  {
    id: 7,
    title: "Store, Process, and Manage Data on Google Cloud - Console",
    issuer: "Google",
    issueDate: "Nov 2026",
    category: "Google Cloud & Agents",
    credentialId: "29527384",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/29527384?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 8,
    title: "Explore Generative AI in Agent Platform",
    issuer: "Google",
    issueDate: "Nov 2026",
    category: "Google Cloud & Agents",
    credentialId: "29526842",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/29526842?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 9,
    title: "Develop AI-Powered Prototypes in Google AI Studio",
    issuer: "Google",
    issueDate: "Nov 2026",
    category: "Google Cloud & Agents",
    credentialId: "29512042",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/29512042?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 10,
    title: "Configure Service Accounts and IAM Roles for Google Cloud",
    issuer: "Google",
    issueDate: "Nov 2026",
    category: "Google Cloud & Agents",
    credentialId: "29484108",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/29484108?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 11,
    title: "Using the Google Cloud Speech API",
    issuer: "Google",
    issueDate: "Nov 2026",
    category: "Google Cloud & Agents",
    credentialId: "29483675",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/29483675?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 12,
    title: "Implement Speech and Language Solutions with Pre-trained APIs",
    issuer: "Google",
    issueDate: "Nov 2026",
    category: "Google Cloud & Agents",
    credentialId: "29479968",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/29479968?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 13,
    title: "Create Your First Gemini Enterprise Application",
    issuer: "Google",
    issueDate: "Nov 2026",
    category: "Google Cloud & Agents",
    credentialId: "29479360",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/29479360?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 14,
    title: "The Basics of Google Cloud Compute",
    issuer: "Google",
    issueDate: "Oct 2026",
    category: "Google Cloud & Agents",
    credentialId: "29229983",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/29229983?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 15,
    title: "Orchestrate Multi-agent Workflows with Gemini Enterprise",
    issuer: "Google",
    issueDate: "Oct 2026",
    category: "Google Cloud & Agents",
    credentialId: "29229602",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/29229602?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 16,
    title: "Implement Event-Driven Messaging and Automation Workflows",
    issuer: "Google",
    issueDate: "Oct 2026",
    category: "Google Cloud & Agents",
    credentialId: "28891199",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/28891199?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 17,
    title: "Build a Website on Google Cloud",
    issuer: "Google",
    issueDate: "Oct 2026",
    category: "Google Cloud & Agents",
    credentialId: "28857893",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/28857893?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 18,
    title: "ANDRO AI",
    issuer: "Ryvoc Ideas Pvt Ltd",
    issueDate: "Sep 2026",
    category: "Databases, Workshops & Competitions",
    credentialId: "ANDRO-7F1B75AC",
    verificationUrl:
      "https://admin.androai.io/certificates/6aa6222b70d9bfbd7f1b75ac?token=mpH9YCk_ft2Ny6vXidMFp2QH6At9l2gt4a1nccf1pi4",
  },
  {
    id: 19,
    title: "Microsoft Applied Skills: Generate reports with AI research agents",
    issuer: "Microsoft",
    issueDate: "Aug 2026",
    category: "Databases, Workshops & Competitions",
    credentialId: "D49A7C3CD3FC4290",
    verificationUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/ShaikFarook-5686/D49A7C3CD3FC4290?sharingId=27D206DF108CA836",
  },
  {
    id: 20,
    title: "IICT Skill House Program on Foundation Course on AI Readiness",
    issuer: "IICT Skill House",
    issueDate: "Aug 2026",
    category: "Databases, Workshops & Competitions",
    credentialId: "IICT-18072656961",
    verificationUrl:
      "https://drive.google.com/file/d/1gsSMeI95qXq7RbkIUv3n_5P3GxiTZcV_/view?usp=drive_link",
  },
  {
    id: 21,
    title: "Be10x AI Tools Workshop",
    issuer: "Be10x",
    issueDate: "Aug 2026",
    category: "Databases, Workshops & Competitions",
    verificationUrl:
      "https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd09971612846",
  },
  {
    id: 22,
    title: "Gen AI Agents: Transform Your Organization",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "26124766",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/26124766?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 23,
    title: "Gen AI Apps: Transform Your Work",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "26124686",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/26124686?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 24,
    title: "Gen AI: Navigate the Landscape",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "26020703",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/26020703?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 25,
    title: "Gen AI: Unlock Foundational Concepts",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "26020549",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/26020549?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 26,
    title: "Gen AI: Beyond the Chatbot",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "25998610",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/25998610?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 27,
    title: "Responsible AI: Applying AI Principles with Google Cloud",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "25998147",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/25998147?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 28,
    title: "Introduction to Responsible AI",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "25988517",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/25988517?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 29,
    title: "Introduction to Large Language Models",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "25988339",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/25988339?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 30,
    title: "Introduction to Generative AI",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "25949414",
    verificationUrl:
      "https://www.skills.google/public_profiles/1665b9cb-e6d4-4e04-af97-d0051c27cfcb/badges/25949414?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    id: 31,
    title: "Prompt Design in Vertex AI Skill Badge",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Prompt Engineering",
    verificationUrl:
      "https://www.credly.com/badges/b821fce1-3e42-493b-af1e-5d5338fb5d60/linked_in_profile",
  },
  {
    id: 32,
    title: "Google AI Essentials V1",
    issuer: "Coursera",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    verificationUrl:
      "https://www.credly.com/badges/73a6d17c-347c-4680-b223-819b8cf9aa85/linked_in_profile",
  },
  {
    id: 33,
    title: "Google Prompting Essentials Specialization",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Prompt Engineering",
    credentialId: "27TGG2B41JKE",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/specialization/27TGG2B41JKE",
  },
  {
    id: 34,
    title: "Use AI as a Creative or Expert Partner",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Prompt Engineering",
    credentialId: "WPTQ8CY3GMBC",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/records/WPTQ8CY3GMBC",
  },
  {
    id: 35,
    title: "Google AI Essentials Specialization",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "U2X09PQU9YEX",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/specialization/U2X09PQU9YEX",
  },
  {
    id: 36,
    title: "Stay Ahead of the AI Curve",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "RU4NORJYNJTP",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/records/RU4NORJYNJTP",
  },
  {
    id: 37,
    title: "Speed Up Data Analysis and Presentation Building",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Prompt Engineering",
    credentialId: "R8XJ21F95S7R",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/records/R8XJ21F95S7R",
  },
  {
    id: 38,
    title: "Design Prompts for Everyday Work Tasks",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Prompt Engineering",
    credentialId: "W9VA7AURBW1Y",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/records/W9VA7AURBW1Y",
  },
  {
    id: 39,
    title: "Start Writing Prompts like a Pro",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Prompt Engineering",
    credentialId: "BXS7GOX7H0QI",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/records/BXS7GOX7H0QI",
  },
  {
    id: 40,
    title: "Use AI Responsibly",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "GB547LN5IULG",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/records/GB547LN5IULG",
  },
  {
    id: 41,
    title: "Discover the Art of Prompting",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Prompt Engineering",
    credentialId: "HZHVIPSLXDI9",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/records/HZHVIPSLXDI9",
  },
  {
    id: 42,
    title: "Maximize Productivity With AI Tools",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "52Z5162CS2MB",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/records/52Z5162CS2MB",
  },
  {
    id: 43,
    title: "Introduction to AI",
    issuer: "Google",
    issueDate: "Jul 2026",
    category: "Generative AI & LLMs",
    credentialId: "GVEJ21LBEOAD",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/verify/GVEJ21LBEOAD",
  },
];
