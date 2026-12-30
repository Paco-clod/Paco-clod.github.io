export type ProjectCategory = "Data & IA" | "Dev Web & Mobile" | "Consulting SI";
export type ProjectVisibility = "private" | "open-source";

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
  featured?: boolean;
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
  current?: boolean;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  detail: string;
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
