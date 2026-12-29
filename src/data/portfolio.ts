export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: "github" | "linkedin" | "youtube" | "blog";
  handle: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  program?: string;
  period: string;
  icon: "graduation" | "university";
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "code" | "analytics";
  deliverables: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Deep Learning" | "Machine Learning";
  format: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  ctaLabel: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export const SITE_META = {
  name: "Yousef Koriem",
  role: "Machine Learning Engineer",
  tagline:
    "As an undergrad Machine Learning engineer, I bring fresh research-driven ideas to practical AI applications—proving that innovation doesn't wait for a degree.",
  email: "yousefkoriem@live.com",
  blogUrl: "https://yousef-koriem.blogspot.com/",
  logo: "/img/blue-fox-no-bg.png",
  siteUrl: "https://yousefkoriem.github.io",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Education", href: "#education", id: "education" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/yousefkoriem/",
    icon: "github",
    handle: "@yousefkoriem",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/yousefkoriem/",
    icon: "linkedin",
    handle: "in/yousefkoriem",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@yousefkoriem",
    icon: "youtube",
    handle: "@yousefkoriem",
  },
  {
    name: "Blog",
    href: "https://yousef-koriem.blogspot.com/",
    icon: "blog",
    handle: "yousef-koriem.blogspot.com",
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "depi",
    institution: "Digital Egypt Pioneers Initiative (DEPI)",
    program: "AI & Data Science Track",
    period: "June 2025 – Present",
    icon: "graduation",
    highlights: ["Machine Learning", "Azure Machine Learning Solutions"],
  },
  {
    id: "fcai",
    institution: "Faculty of Computers and Artificial Intelligence",
    program: "B.Sc. Computer Science & AI",
    period: "September 2023 – Present",
    icon: "university",
    highlights: [
      "C++ and Python",
      "OOP, Data Structures & Algorithms",
      "Database Systems",
    ],
  },
];

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: "building-models",
    title: "Building Models",
    description:
      "Design, train, and evaluate machine learning models tailored to satisfy the exact requirements of your task.",
    icon: "code",
    deliverables: [
      "Feature engineering & preprocessing pipelines",
      "Model selection, tuning & evaluation",
      "Deployment-ready APIs & interactive demos",
    ],
  },
  {
    id: "data-analysis",
    title: "Data Analysis",
    description:
      "Uncover meaningful patterns and actionable insights from raw data to support clear, informed decisions.",
    icon: "analytics",
    deliverables: [
      "Exploratory data analysis & cleaning",
      "Clear visual storytelling & reporting",
      "Statistical insights & performance metrics",
    ],
  },
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: "ieee-ai-chatbot",
    title: "AI Chatbot for IEEE Beni Suef",
    category: "Deep Learning",
    format: "Hugging Face Space",
    description:
      "An interactive AI assistant built for the IEEE Beni Suef Student Branch to answer student inquiries about technical and non-technical committees.",
    image: "/img/proj3.jpg",
    imageAlt: "Screenshot of the IEEE Beni Suef AI Chatbot interface on Hugging Face Spaces",
    href: "https://huggingface.co/spaces/amrhassank/IEEE_AI_ChatBot",
    ctaLabel: "Open Space",
  },
  {
    id: "cruise-ship-classifier",
    title: "Cruise Ship Classification Model",
    category: "Machine Learning",
    format: "Kaggle Notebook",
    description:
      "Multi-class classification pipeline predicting how well a ship suits cruise operations, evaluated with confusion matrices and model comparisons.",
    image: "/img/proj1.png",
    imageAlt: "Confusion matrix showing classification performance for the cruise ship dataset",
    href: "https://www.kaggle.com/code/yousefkoriem/depi-r3-lm-task/",
    ctaLabel: "View Notebook",
  },
  {
    id: "titanic-prediction",
    title: "Titanic Prediction Competition",
    category: "Machine Learning",
    format: "Kaggle Notebook",
    description:
      "End-to-end supervised learning workflow covering data exploration, feature engineering, and survival prediction for Kaggle's Titanic benchmark.",
    image: "/img/proj2.jpeg",
    imageAlt: "Illustration representing the Titanic survival prediction Kaggle competition",
    href: "https://www.kaggle.com/code/yousefkoriem/titanic-prediction",
    ctaLabel: "View Notebook",
  },
];

export const HARD_SKILL_GROUPS: SkillGroup[] = [
  {
    id: "python-libraries",
    label: "Python Libraries",
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-Learn"],
  },
  {
    id: "ai-libraries",
    label: "AI Libraries",
    items: ["LangChain", "LangGraph"],
  },
  {
    id: "web-development",
    label: "Web Development",
    items: ["React", "Streamlit", "Flask", "FastAPI"],
  },
];

export const SOFT_SKILLS: string[] = [
  "Teamwork",
  "Time Management",
  "Problem-Solving",
];
