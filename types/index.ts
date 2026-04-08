import { LucideIcon } from "lucide-react";

export interface NavItem {
  name: string;
  href: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  positioningStatement: string;
  credibilityIndicator: string;
  email: string;
  github: string;
  linkedin: string;
  aboutText: string;
}

export interface Project {
  id: string;
  title: string;
  problemStatement: string;
  solution: string;
  keyFeatures: string[];
  techStack: string[];
  advancedConcept: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  impact: string[];
  techUsed: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}
