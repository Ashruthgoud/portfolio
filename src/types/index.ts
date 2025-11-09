// Type definitions for portfolio data

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  resumeUrl?: string;
  socialLinks: {
    linkedin?: string;
    github?: string;
    behance?: string;
    dribbble?: string;
    facebook?: string;
    whatsapp?: string;
    instagram?: string;
  };
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Education {
  institution: string;
  degree: string;
  location: string;
  period: string;
  grade: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  description: string[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  role: string;
  period: string;
  thumbnail: string;
  problem: string;
  solution: string;
  process: {
    research?: string;
    wireframes?: string;
    design?: string;
    testing?: string;
  };
  technologies: string[];
  highlights: string[];
  images?: string[];
  link?: string;
  featured: boolean;
}

export interface CaseStudy extends Project {
  challenge: string;
  approach: string;
  userPersonas?: {
    name: string;
    age: number;
    goals: string[];
    painPoints: string[];
  }[];
  userJourney?: {
    step: string;
    action: string;
    emotion: string;
  }[];
  designSystem?: {
    colors: string[];
    typography: string[];
    components: string[];
  };
  iterations?: {
    version: string;
    changes: string;
    rationale: string;
  }[];
  outcome: {
    metrics?: string[];
    learnings: string[];
    nextSteps: string[];
  };
}

