export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroData {
  name: string;
  title: string;
  tagline: string;
  status: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export interface AboutHighlight {
  label: string;
  value: string;
}

export interface AboutData {
  bio: string;
  highlights: AboutHighlight[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  bullets: string[];
  liveUrl?: string;
  liveLabel?: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  highlights?: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  collaboratorNote?: string;
}

export interface AchievementItem {
  title: string;
  detail?: string;
  type: 'award' | 'paper' | 'hackathon';
  linkUrl?: string;
  linkLabel?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period?: string;
  gpa: string;
  coursework?: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ContactData {
  heading: string;
  subheading: string;
  email: string;
  github: string;
  linkedin: string;
  ctaLabel: string;
}

export interface PortfolioData {
  brandMonogram: string;
  navLinks: NavLinkItem[];
  hero: HeroData;
  about: AboutData;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  contact: ContactData;
  footerText: string;
}

/**
 * Centralized portfolio content.
 * Edit this file to update any section, link, project, or skill without touching UI components.
 */
export const portfolioData: PortfolioData = {
  brandMonogram: 'MSS',
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    name: 'Mohammed Sham Saleem',
    title: 'AI/ML Engineer',
    tagline:
      'Building explainable AI and real-world systems, from edge devices to full-stack apps.',
    status: 'Open to AI/ML internships',
    primaryCta: { label: 'View Projects', href: '#projects' },
    secondaryCta: { label: 'Contact Me', href: '#contact' },
  },
  about: {
    bio: 'I am an undergraduate pursuing a B.Tech in Computer and Communication Engineering at Amrita Vishwa Vidyapeetham, Coimbatore (2024–2028, GPA 9.13). My work focuses on explainable machine learning, computer vision, and socially impactful technology—bridging research-grade models with reliable, production-ready software.',
    highlights: [
      { label: 'Degree', value: 'B.Tech CCE (2024–2028)' },
      { label: 'Institution', value: 'Amrita Vishwa Vidyapeetham, Coimbatore' },
      { label: 'Academic Standing', value: 'GPA 9.13 / 10' },
      { label: 'Focus Areas', value: 'Explainable ML, Computer Vision, Edge AI' },
    ],
  },
  experience: [
    {
      role: 'Flutter Developer / Computer Vision Intern',
      organization: 'SPI Equipments',
      period: 'Apr 2026 – Jun 2026',
      bullets: [
        'Designed and developed a Flutter-based equipment management dashboard with responsive interfaces and backend data integration.',
        'Built OpenCV computer vision algorithms to automate fabric GSM (grams per square meter) measurement from images, improving consistency over a manual process.',
        'Collaborated on testing and refining CV methods, contributing to code reviews and debugging to improve measurement accuracy.',
      ],
    },
    {
      role: 'Freelance Developer',
      organization: 'Shree Shala Sunshine International School',
      period: '2026',
      bullets: [
        'Built the software for a custom AI robot used by 500+ students and 25+ teachers.',
        'Developed a Python application running a locally hosted LLM (Qwen via Ollama) with edge TTS to answer student questions aloud.',
      ],
      liveUrl: 'https://mncp-website.vercel.app/',
      liveLabel: 'Live Project (Client Website)',
    },
    {
      role: 'AI/ML Intern',
      organization: 'ShadowFox',
      period: 'Nov 2025 – Dec 2025',
      bullets: [
        'Built an end-to-end house price prediction pipeline with Random Forest, covering preprocessing, feature engineering, training, and evaluation.',
        'Structured the project in modular, object-oriented Python for reuse and maintainability.',
      ],
    },
  ],
  projects: [
    {
      title: 'Comyvo: Verified Campus Carpool',
      description:
        'Carpool web app for verified Amrita University students.',
      tech: ['Next.js', 'Supabase', 'OTP authentication'],
      liveUrl: 'https://comyvo.vercel.app/',
      githubUrl: 'https://github.com/Zenitsu272/Comyvo',
    },
    {
      title: 'School Robot Software',
      description:
        'Voice-enabled AI robot for a school, answering student questions aloud using a locally hosted LLM.',
      tech: ['Python', 'Ollama (Qwen)', 'edge TTS'],
      githubUrl: 'https://github.com/sham-push-p1/VoiceAgent',
    },
    {
      title: 'KSP Crime Intelligence Platform',
      description:
        'Scalable backend and hybrid RAG system for a crime records database, with NL-to-query translation, GIS heatmaps, and criminal network graphs.',
      highlights: [
        'Built a secure Node.js/Express and PostgreSQL backend with RBAC, Zod validation, and a 12,000+ record schema.',
        'Hybrid RAG (keyword, vector embeddings, cosine similarity) using local Ollama models.',
      ],
      tech: [
        'Node.js',
        'Express',
        'PostgreSQL',
        'Knex.js',
        'React 18',
        'Docker',
        'Nginx',
        'Ollama',
      ],
      liveUrl:
        'https://ksp-crime-algolabs-60079240394.development.catalystserverless.in/app/index.html',
      githubUrl: 'https://github.com/sham-push-p1/ksp',
    },
    {
      title: "CogniVeil: Early Dementia & Alzheimer's Detection",
      description:
        'Explainable ML system for cognitive-decline risk, combining cognitive tests with behavioral telemetry.',
      highlights: [
        'CatBoost classifier with SHAP explainability.',
        'Secure FastAPI backend with JWT auth and a React 19 dashboard.',
      ],
      tech: [
        'Python',
        'FastAPI',
        'CatBoost',
        'SHAP',
        'SQLite',
        'React 19',
        'Recharts',
      ],
      githubUrl: 'https://github.com/siddharth-78968/Cogniveil',
    },
    {
      title: 'AURA Voice Agent',
      description:
        'Local-first multilingual voice agent with dual RAG (ChromaDB vector memory and Google Drive document retrieval).',
      highlights: [
        'LangGraph function-calling orchestration and a desktop UI synced via WebSockets.',
      ],
      tech: ['Python', 'LangGraph', 'ChromaDB', 'WebSockets'],
      githubUrl: 'https://github.com/sham-push-p1/VoiceAgent',
    },
  ],
  achievements: [
    {
      title: 'Best Paper Award, IEEE PuneCon 2025',
      detail:
        '"Explainable ML Framework for Heart Disease Prediction Using SHAP-Based Feature Optimization."',
      type: 'award',
      linkUrl: 'https://ieeexplore.ieee.org/document/11378622',
      linkLabel: 'View on IEEE Xplore',
    },
    {
      title: "Paper presented at ICDSBD'26, Chennai (SRM Kattankulathur)",
      detail:
        '"Spatial-Temporal Deep Learning-Based Adaptive Modulation and Coding for Next Gen Wireless Networks."',
      type: 'paper',
    },
    {
      title: 'Finalist, TechHorizon Hackathon 2026, Bangalore',
      type: 'hackathon',
    },
  ],
  education: [
    {
      degree: 'B.Tech, Computer and Communication Engineering',
      institution: 'Amrita Vishwa Vidyapeetham, Coimbatore',
      period: '2024–2028',
      gpa: 'GPA 9.13',
      coursework: [
        'Data Structures & Algorithms',
        'DBMS',
        'Operating Systems',
        'Computer Architecture',
        'Machine Learning',
      ],
    },
    {
      degree: 'CBSE Grade 12',
      institution: 'Kikani Vidhya Mandir, Coimbatore',
      gpa: 'GPA 9.20',
    },
  ],
  skills: [
    {
      category: 'AI/ML',
      items: [
        'Python',
        'Scikit-learn',
        'Random Forest',
        'CatBoost',
        'SHAP',
        'OpenCV',
        'LangGraph',
        'RAG',
        'Ollama',
      ],
    },
    {
      category: 'Web',
      items: ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'Flutter'],
    },
    {
      category: 'Data and infra',
      items: [
        'PostgreSQL',
        'SQLite',
        'Supabase',
        'ChromaDB',
        'Docker',
        'Nginx',
        'Git/GitHub',
      ],
    },
  ],
  contact: {
    heading: "Let's build something impactful",
    subheading:
      'I am currently seeking AI/ML engineering internships and research collaborations. Feel free to reach out directly via email or connect on GitHub and LinkedIn.',
    email: 'shamfiz2006@gmail.com',
    github: 'https://github.com/sham-push-p1',
    linkedin: 'https://www.linkedin.com/in/mohammed-sham-saleem-374a35377',
    ctaLabel: 'Send Email',
  },
  footerText: '© 2026 Mohammed Sham Saleem. Built with React & Vite.',
};
