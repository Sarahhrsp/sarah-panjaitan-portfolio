export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "linkedin" | "github" | "mail" | "twitter" | "file";
}

export interface Metric {
  label: string;
  value: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  metrics: Metric[];
  tags: string[];
  year: string;
}

export interface LibraryProject {
  id: string;
  title: string;
  description: string;
  tags: string[];
  year: string;
  href?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  location: string;
  start: string;
  end: string;
  detail: string;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  year: string;
}
