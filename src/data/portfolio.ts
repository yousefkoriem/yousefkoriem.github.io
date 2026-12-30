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
  pagesUrl?: string;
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
    "CS undergraduate (GPA 3.68) focused on applied Machine Learning, Computer Vision, and RAG / Agentic AI systems — Founder & Chairman of IEEE CS/CIS BSU Chapter and 2× ECPC Finalist.",
  email: "yousefkoriem@live.com",
  blogUrl: "https://yousef-koriem.blogspot.com/",
  avatar: "https://avatars.githubusercontent.com/u/38859350?v=4",
  logo: "https://avatars.githubusercontent.com/u/38859350?v=4",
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
    program: "Microsoft Machine Learning Engineer Track",
    period: "June 2025 – December 2025",
    icon: "graduation",
    highlights: [
      "End-to-end supervised, unsupervised & deep learning pipelines",
      "Computer Vision, NLP & Azure Machine Learning workflows",
      "Capstone ship performance classification & model evaluation",
    ],
  },
  {
    id: "fcai",
    institution: "Faculty of Computers and Artificial Intelligence",
    program: "B.Sc. Computer Science · Beni Suef University",
    period: "October 2023 – Present",
    icon: "university",
    highlights: [
      "GPA: 3.68 / 4.0 · Core coursework in ML, CV, Neural Networks & AI Agents",
      "Founder & Chairman — IEEE CS/CIS BSU Chapter",
      "Head of AI Committee — IEEE Beni Suef Student Branch",
      "2× ECPC Finalist (2024 & 2025) · Technical Mentor @ ICPC BSU (50+ students)",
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
    id: "safety-helmet-detection",
    title: "Safety Helmet Detection (IEEE Research)",
    category: "Deep Learning",
    format: "Streamlit Dashboard",
    description:
      "Head-level PPE compliance detection benchmark on SHEL5K comparing RetinaNet-R50-FPN, YOLO11s (74.2 FPS), and RT-DETR-L (0.6335 mAP@50–95) with an IEEE paper.",
    image: "/img/proj-helmet.png",
    imageAlt: "Test metrics and Pareto frontier comparing RetinaNet, YOLO11s, and RT-DETR-L",
    href: "https://computer-vision-research-g3-wed.streamlit.app/",
    ctaLabel: "Open Dashboard",
    pagesUrl: "https://yousefkoriem.github.io/Computer-Vision-Research/",
  },
  {
    id: "paysim-fraud-detection",
    title: "PaySim Financial Fraud Detection",
    category: "Machine Learning",
    format: "Streamlit App",
    description:
      "16 controlled class-imbalance experiments across RF, Balanced RF, XGBoost, and LightGBM — deployed with calibrated XGBoost (0.9986 PR-AUC), SHAP, and batch scoring.",
    image: "/img/proj-paysim.png",
    imageAlt: "Model metrics comparison across PaySim fraud detection experiments",
    href: "https://machine-learning-project-cs-t1.streamlit.app/",
    ctaLabel: "Open Live App",
    pagesUrl: "https://yousefkoriem.github.io/Machine-Learning-Project/",
  },
  {
    id: "ai4i-predictive-maintenance",
    title: "AI4I 2020 Predictive Maintenance",
    category: "Deep Learning",
    format: "PyTorch & Streamlit",
    description:
      "End-to-end PyTorch failure prediction (0.9801 ROC-AUC) with physics-informed features, fine-tuned transfer learning for 5-mode diagnosis, and What-if analysis.",
    image: "/img/proj-ai4i.png",
    imageAlt: "AI4I 2020 predictive maintenance held-out test evaluation curves",
    href: "https://github.com/yousefkoriem/AI4I-Predictive-Maintenance",
    ctaLabel: "View Project",
    pagesUrl: "https://yousefkoriem.github.io/AI4I-Predictive-Maintenance/",
  },
  {
    id: "ieee-ai-chatbot",
    title: "IEEE AI Chatbot (RAG & FastAPI)",
    category: "Deep Learning",
    format: "GitHub Repository",
    description:
      "Production RAG assistant for IEEE Beni Suef Student Branch powered by Gemini 2.5 Flash, LangChain, Pinecone, LangSmith tracing, Gradio UI, and FastAPI REST routes.",
    image: "/img/proj3.jpg",
    imageAlt: "Screenshot of the IEEE Beni Suef AI Chatbot interface",
    href: "https://github.com/yousefkoriem/IEEE-AI-Chatbot",
    ctaLabel: "View Repository",
    pagesUrl: "https://yousefkoriem.github.io/IEEE-AI-Chatbot/",
  },
  {
    id: "zero-debris",
    title: "Egypt Observer-1 · ZeroDebris",
    category: "Machine Learning",
    format: "Simulation & 3D Web",
    description:
      "Earth Observation satellite and orbital debris simulation paired with a Next.js/CesiumJS 3D mission control dashboard, Supabase backend, and C++ sensor firmware.",
    image: "/img/proj-zerodebris.png",
    imageAlt: "Orbital trajectory analysis graph for Egypt Observer-1 ZeroDebris",
    href: "https://github.com/yousefkoriem/ZeroDebris",
    ctaLabel: "View Project",
    pagesUrl: "https://yousefkoriem.github.io/ZeroDebris/",
  },
  {
    id: "cruise-ship-classifier",
    title: "Cruise Ship Classification (DEPI)",
    category: "Machine Learning",
    format: "Kaggle Notebook",
    description:
      "Multi-class classification pipeline predicting how well a ship suits cruise operations, built for Microsoft's DEPI track with confusion matrices and grid search.",
    image: "/img/proj1.png",
    imageAlt: "Confusion matrix showing classification performance for the cruise ship dataset",
    href: "https://www.kaggle.com/code/yousefkoriem/depi-r3-lm-task/",
    ctaLabel: "View Notebook",
    pagesUrl: "https://yousefkoriem.github.io/DEPI_R3_ML_Task/",
  },
];

export const HARD_SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ml-dl-cv",
    label: "ML, Deep Learning & CV",
    items: [
      "PyTorch",
      "TensorFlow",
      "XGBoost",
      "LightGBM",
      "Scikit-Learn",
      "OpenCV",
      "YOLO11",
      "RT-DETR",
      "SHAP",
    ],
  },
  {
    id: "genai-rag",
    label: "GenAI, RAG & Agents",
    items: ["LangChain", "LangGraph", "Google Gemini", "Pinecone"],
  },
  {
    id: "web-tools",
    label: "APIs, Web & Cloud Tools",
    items: [
      "FastAPI",
      "Streamlit",
      "Gradio",
      "Next.js",
      "React",
      "TypeScript",
      "Docker",
      "Linux",
    ],
  },
];

export const SOFT_SKILLS: string[] = [
  "Technical Leadership",
  "Mentoring & Teaching",
  "Problem-Solving",
  "Teamwork",
];
