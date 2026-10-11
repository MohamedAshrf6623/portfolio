export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  category: 'Full-Stack' | 'Systems & Low-Level' | 'Backend & Algorithms';
  technologies: string[];
  period?: string;
  shortDescription: string;
  overview: string;
  features: string[];
  architectureSummary: string;
  technicalDeepDives: {
    title: string;
    description: string;
    points?: string[];
    codeSnippet?: string;
    codeLanguage?: string;
  }[];
  githubUrl?: string;
  demoUrl?: string;
  liveUrl?: string;
  screenshotCaption?: string;
  tags: string[];
  isFeatured?: boolean;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export interface TrainingItem {
  title: string;
  institution: string;
  type: 'Summer Training' | 'Professional Course';
  description?: string;
}

export interface TechnicalActivity {
  role: string;
  organization: string;
  location?: string;
  focus: string;
}

export interface EducationInfo {
  degree: string;
  field: string;
  institution: string;
  gpa: string;
  rank: string;
  period: string;
  location?: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  credentialUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  organizationUrl?: string;
  location?: string;
  type?: string;
  period: string;
  isActive?: boolean;
  description?: string;
  bullets: string[];
}
