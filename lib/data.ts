import {
  NavLink,
  SocialLink,
  ExperienceEntry,
  FeaturedProject,
  LibraryProject,
  SkillGroup,
  EducationEntry,
  CertificationEntry,
} from "./types";

export const siteConfig = {
  name: "Sarah Panjaitan",
  role: "Senior AI Product Manager",
  focus: "AI-Powered Commerce, Payments & Product Analytics",
  location: "Boston, MA",
  email: "sarahratnapanjaitan@gmail.com",
  tagline: "I turn AI and data into commerce and payments products that move the P&L.",
  description:
    "Senior Product Manager with 6+ years building AI-powered measurement, ads, commerce, attribution, and product analytics platforms across ByteDance (TikTok Shop), Alibaba, Grab, Aruna, and FindMe.",
  url: "https://sarahpanjaitan.com",
  resumeHref: "/resume/Sarah-Panjaitan-Resume.pdf",
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Library", href: "#library" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com/in/sarah-pjtn/", icon: "linkedin" },
  { label: "Email", href: "mailto:sarahratnapanjaitan@gmail.com", icon: "mail" },
];

export const heroMetrics = [
  { label: "Business impact delivered", value: "$95M+" },
  { label: "Client activation lift", value: "35%" },
  { label: "Markets served", value: "13+" },
];

export const aboutStats = [
  { label: "Years in product", value: "6" },
  { label: "Business impact delivered", value: "$95M+" },
  { label: "Cross-functional team members led", value: "20" },
  { label: "Countries / markets", value: "13+" },
];

export const experience: ExperienceEntry[] = [
  {
    id: "exp-01",
    company: "FindMe",
    role: "AI Product Manager",
    location: "New York",
    start: "2025",
    end: "Present",
    summary:
      "Own end-to-end product delivery across Portfolio Management, Analytics, Cloud Infrastructure, AI, and Verification, leading a 20-member cross-functional team across Engineering, AI, Design, QA, and Product.",
    highlights: [
      "Launched a 0→1 AI-powered Client Portfolio Platform serving 10K+ users, increasing client activation 35% through AI-assisted onboarding, personalized portfolio recommendations, and behavioral analytics.",
      "Improved portfolio conversion 28% by defining the product roadmap, success metrics, experimentation framework, A/B testing strategy, and measurement dashboards for portfolio discovery and engagement.",
      "Reduced manual reporting 60% while improving executive decision-making efficiency 22% by building AI-powered portfolio intelligence, workflow automation, and LLM-assisted insights using SQL, Python, Cursor AI, Claude, and ChatGPT.",
      "Drove Agile execution end-to-end by writing PRDs, product specifications, user stories, and backlog prioritization with Engineering, Design, and QA.",
    ],
    tags: ["0-to-1", "AI Product", "Portfolio Intelligence", "LLMs"],
  },
  {
    id: "exp-02",
    company: "Alibaba Group (Lazada)",
    role: "Senior Manager & Liaison to VP",
    location: "Jakarta",
    start: "2024",
    end: "2024",
    summary:
      "Led merchant intelligence, commerce measurement, and executive reporting products supporting commercial strategy across seven Southeast Asian markets.",
    highlights: [
      "Generated $16M+ incremental revenue by launching merchant intelligence, commerce measurement, payment analytics, and executive reporting products across 7 SEA markets.",
      "Improved merchant retention 12% by developing cohort analytics, behavioral segmentation, lifecycle measurement, and forecasting models using transaction and payment data.",
      "Reduced executive reporting effort 70% through KPI automation, financial reporting, forecasting, and VP-level executive dashboards.",
      "Partnered with Finance, Commercial, Marketplace Operations, and Engineering to redesign merchant payment workflows and regional reporting for multi-country marketplace expansion.",
    ],
    tags: ["Commerce", "Payments Analytics", "Executive Reporting"],
  },
  {
    id: "exp-03",
    company: "ByteDance (TikTok Shop SEA)",
    role: "Senior Product Manager",
    location: "Singapore, Indonesia",
    start: "2023",
    end: "2024",
    summary:
      "Owned the roadmap for the TikTok Shop Measurement & Commerce Platform — ads measurement, attribution, Live Commerce reporting, and seller intelligence across six Southeast Asian markets.",
    highlights: [
      "Delivered $12M+ annual business impact owning Ads measurement, campaign analytics, attribution insights, and seller intelligence across 6 SEA markets.",
      "Improved seller acquisition conversion 18% while reducing CAC 15% by building attribution models, experimentation frameworks, and recommendation systems across advertiser and seller funnels.",
      "Reduced operational costs 25% and reporting time 60–75% by commercializing F-Commerce COS & SeaLink, providing measurement dashboards and executive business intelligence.",
      "Led 10+ cross-functional members across Engineering, Data Science, Commercial, Marketing, and Operations to define PRDs and launch scalable Ads & Commerce capabilities.",
    ],
    tags: ["Ads Measurement", "Attribution", "Live Commerce", "Experimentation"],
  },
  {
    id: "exp-04",
    company: "Grab",
    role: "Business Strategy & Operations Manager",
    location: "Southeast Asia",
    start: "2021",
    end: "2023",
    summary:
      "Managed payment transaction volume and merchant onboarding across a regional marketplace serving thousands of merchants and users.",
    highlights: [
      "Managed $67M+ payment transaction volume supporting 5,000+ merchants and 38,000+ users, improving onboarding, settlement workflows, and third-party payment integrations.",
      "Improved merchant acquisition efficiency 20% using ElasticSearch, merchant segmentation, and pricing intelligence to enhance merchant discovery.",
      "Reduced reconciliation effort 25% by launching payment analytics dashboards and workflow automation across Product, Finance, and Operations.",
      "Partnered with Product, Engineering, Finance, and payment providers to launch scalable APIs and regional commerce products.",
    ],
    tags: ["Payments", "Marketplace", "Merchant Ops"],
  },
  {
    id: "exp-05",
    company: "Aruna Indonesia",
    role: "Digital Strategy Product Manager",
    location: "Jakarta",
    start: "2019",
    end: "2021",
    summary:
      "Led 0→1 development of a digital wallet, payment platform, and seafood marketplace ecosystem serving thousands of users across Indonesia.",
    highlights: [
      "Scaled Aruna Smart Wallet adoption 150% YoY leading 0→1 development of a digital wallet and marketplace ecosystem serving 5,000+ users.",
      "Reduced manual reconciliation 60% by integrating Smart Wallet with ERP, CRM, accounting systems, logistics providers, and banking partners.",
      "Delivered 20+ product releases through roadmap definition, PRDs, and cross-functional collaboration across Engineering, Finance, and Operations.",
      "Expanded marketplace adoption across 25 regional branches through customer discovery, localization strategy, and merchant onboarding.",
    ],
    tags: ["Digital Wallet", "0-to-1", "Marketplace"],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: "proj-01",
    title: "AI Portfolio Intelligence Platform",
    category: "Generative AI · LLMs · 0-to-1",
    year: "2025",
    summary:
      "A 0→1 AI-powered client portfolio platform combining LLM-assisted onboarding, personalized recommendations, and behavioral analytics.",
    problem:
      "Clients had no intuitive way to discover and engage with portfolio options, and executives lacked real-time visibility into portfolio performance without heavy manual reporting.",
    approach:
      "Led a 20-person cross-functional team across Engineering, AI, Design, QA, and Product to define the roadmap, success metrics, and experimentation framework. Used LLMs (Claude, ChatGPT) and Python/SQL to power personalized recommendations and automate portfolio intelligence and executive insights.",
    outcome:
      "Serving 10,000+ users today, the platform lifted client activation and portfolio conversion while cutting manual reporting significantly and speeding up executive decision-making.",
    metrics: [
      { label: "Users served", value: "10K+" },
      { label: "Client activation lift", value: "35%" },
      { label: "Portfolio conversion lift", value: "28%" },
    ],
    tags: ["LLMs", "Recommendation Systems", "Behavioral Analytics"],
  },
  {
    id: "proj-02",
    title: "TikTok Shop Measurement & Commerce Platform",
    category: "Ads & Commerce · Attribution",
    year: "2023–2024",
    summary:
      "The measurement backbone behind Ads and Live Commerce across six Southeast Asian markets — attribution, campaign analytics, and seller intelligence in one platform.",
    problem:
      "Advertisers and sellers across six markets lacked a unified way to measure campaign performance, attribute outcomes, and understand what was driving (or hurting) conversion and CAC.",
    approach:
      "Owned the roadmap end-to-end: built attribution models, experimentation frameworks, and recommendation systems, and commercialized measurement dashboards (F-Commerce COS & SeaLink) for host performance, seller reporting, and executive business intelligence. Led a 10+ person cross-functional team to ship PRDs through Agile delivery and UAT.",
    outcome:
      "Delivered measurable annual business impact while lifting seller acquisition conversion, cutting CAC, and reducing reporting time by more than half across the region.",
    metrics: [
      { label: "Annual business impact", value: "$12M+" },
      { label: "Seller acquisition lift", value: "18%" },
      { label: "CAC reduction", value: "15%" },
    ],
    tags: ["Attribution", "Ads Measurement", "Live Commerce"],
  },
  {
    id: "proj-03",
    title: "Merchant Intelligence & Executive Reporting (Lazada)",
    category: "Commerce & Payments Analytics",
    year: "2024",
    summary:
      "A merchant intelligence and executive reporting suite supporting commercial strategy across seven Southeast Asian marketplace markets.",
    problem:
      "Commercial and finance teams across seven markets were spending heavily on manual reporting cycles, with limited visibility into merchant retention drivers or payment behavior.",
    approach:
      "Built cohort analytics, behavioral segmentation, and forecasting models on top of transaction and payment data, then automated KPI reporting into VP-level executive dashboards. Partnered directly with Finance, Commercial, and Marketplace Operations to redesign merchant payment workflows for multi-country expansion.",
    outcome:
      "Generated significant incremental revenue and materially improved merchant retention, while cutting executive reporting effort by the majority, freeing leadership time for strategic planning.",
    metrics: [
      { label: "Incremental revenue", value: "$16M+" },
      { label: "Merchant retention lift", value: "12%" },
      { label: "Reporting effort reduction", value: "70%" },
    ],
    tags: ["Merchant Analytics", "Payments", "Executive Dashboards"],
  },
];

export const projectLibrary: LibraryProject[] = [
  {
    id: "lib-01",
    title: "Aruna Smart Wallet",
    description:
      "0→1 digital wallet and payment platform integrated with ERP, CRM, banking, and logistics partners for Indonesia's seafood marketplace ecosystem.",
    tags: ["Digital Wallet", "0-to-1"],
    year: "2019–2021",
  },
  {
    id: "lib-02",
    title: "Grab merchant payment operations",
    description:
      "Payment analytics dashboards and workflow automation supporting $67M+ in transaction volume across 5,000+ merchants.",
    tags: ["Payments", "Merchant Ops"],
    year: "2021–2023",
  },
  {
    id: "lib-03",
    title: "AI MBTA Chatbot",
    description:
      "An AI-powered transit assistant using NLP, vector search, and retrieval-augmented generation (RAG) to turn unstructured transit data into conversational insights.",
    tags: ["NLP", "RAG", "Python"],
    year: "Project",
  },
  {
    id: "lib-04",
    title: "Airbnb executive dashboard",
    description:
      "An executive dashboard analyzing customer sentiment, booking trends, and marketplace performance built in Tableau and SQL.",
    tags: ["Tableau", "SQL", "Data Viz"],
    year: "Project",
  },
  {
    id: "lib-05",
    title: "Customer churn & retention models",
    description:
      "Customer acquisition, retention, and churn prediction models built with SQL, R, and machine learning for lifecycle optimization.",
    tags: ["Machine Learning", "R", "Churn Prediction"],
    year: "Project",
  },
  {
    id: "lib-06",
    title: "Wells Fargo portfolio optimization",
    description:
      "Portfolio performance measurement, benchmark analysis, and risk-return optimization across a $3.9M multi-asset portfolio and 82 securities.",
    tags: ["Portfolio Optimization", "Python", "Tableau"],
    year: "Project",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "skill-strategy",
    title: "Product Management",
    description: "Setting direction and owning delivery end-to-end.",
    skills: [
      "Product strategy & ownership",
      "Product roadmap & discovery",
      "Agile / Scrum",
      "PRDs & user stories",
      "Stakeholder management",
    ],
  },
  {
    id: "skill-ai",
    title: "Data & AI",
    description: "Turning models and data into shippable product features.",
    skills: [
      "Generative AI & LLMs",
      "AI agents",
      "SQL & Python",
      "Machine learning",
      "API integrations (AWS, Azure, GCP)",
    ],
  },
  {
    id: "skill-commerce",
    title: "Commerce & Ads",
    description: "Marketplace, advertising, and personalization at scale.",
    skills: [
      "Ads platforms & campaign management",
      "Marketplace & seller platforms",
      "Product analytics",
      "Experimentation",
      "Recommendation systems & personalization",
    ],
  },
  {
    id: "skill-growth",
    title: "Growth & Analytics",
    description: "Making decisions the data can actually support.",
    skills: [
      "A/B testing & product metrics",
      "Funnel optimization",
      "Acquisition & retention",
      "Cohort analysis, LTV/CAC",
      "Executive dashboards",
    ],
  },
];

export const education: EducationEntry[] = [
  {
    id: "edu-01",
    school: "Hult International Business School",
    degree: "MBA, Business Analytics",
    location: "Boston, New York",
    start: "",
    end: "",
    detail:
      "Relevant coursework: AI & Machine Learning, Product Analytics, Advanced Analytics, Venture Capital, M&A.",
  },
  {
    id: "edu-02",
    school: "Del Institute of Technology",
    degree: "B.Eng., Engineering Management",
    location: "Indonesia",
    start: "",
    end: "",
    detail: "Gold Medal Recipient · 1st Best Graduate.",
  },
];

export const certifications: CertificationEntry[] = [
  {
    id: "cert-01",
    name: "AI for Finance Specialization",
    issuer: "Corporate Finance Institute",
    year: "",
  },
  {
    id: "cert-02",
    name: "FinTech Industry Professional (FTIP™)",
    issuer: "Corporate Finance Institute",
    year: "",
  },
];

export const contactChannels = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    label: "LinkedIn",
    value: "in/sarah-pjtn",
    href: "https://linkedin.com/in/sarah-pjtn/",
  },
  {
    label: "Based in",
    value: siteConfig.location,
    href: undefined,
  },
];
