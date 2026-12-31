export type ProjectCategory = "Data & IA" | "Dev Web & Mobile" | "Consulting SI";
export type ProjectVisibility = "private" | "open-source";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  impact: string;
  category: ProjectCategory;
  stack: string[];
  visibility: ProjectVisibility;
  image?: string;
  githubUrl?: string;
  links?: ProjectLink[];
  featured?: boolean;
}

export interface ExperienceMission {
  title: string;
  context?: string;
  description: string;
}

export interface Experience {
  id: string;
  type: "professional" | "internship";
  role: string;
  company: string;
  contract: string;
  period: string;
  location: string;
  description: string;
  stack: string[];
  missions?: ExperienceMission[];
  current?: boolean;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  detail: string;
  certificateUrl?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  certificateUrl?: string;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export interface ContactPayload {
  nom: string;
  email: string;
  telephone: string;
  sujet: string;
  message: string;
}

export interface ProfileContact {
  label: string;
  value: string;
  href: string;
}

export interface PortfolioProfile {
  fullName: string;
  dateOfBirth: string;
  nationality: string;
  location: string;
  story: string;
  email: ProfileContact;
  phones: ProfileContact[];
  linkedin: ProfileContact;
  github: ProfileContact;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface Language {
  name: string;
  level: string;
  detail: string;
}

export interface ProfessionalReference {
  id: string;
  name: string;
  title: string;
  phones: ProfileContact[];
  emails: ProfileContact[];
  linkedinUrl?: string;
}
