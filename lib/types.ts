export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  overview: string;
  problemSolved: string;
  technologies: string[];
  keyFeatures: string[];
  architecture: {
    description: string;
    flow: string[];
    diagram?: string;
  };
  zones?: {
    name: string;
    detects: string;
    classes: string;
  }[];
  github?: string;
  demo?: string;
  category: "AI / Computer Vision" | "Deep Learning / Bioinformatics" | "Backend Systems";
  metrics?: { label: string; value: string }[];
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: "Internship" | "Full-Time" | "Contract";
  responsibilities: string[];
  technicalContributions: string[];
  impact: string;
  technologies: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
  grade: string;
  location: string;
  highlights?: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: string;
    icon?: string;
  }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  badge: string;
  iconName: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  topic: string;
}
