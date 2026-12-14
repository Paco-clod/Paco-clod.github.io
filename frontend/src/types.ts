export type ProjectCategory = "data" | "web" | "consulting";

export interface Project {
  id?: string;
  title: string;
  category: ProjectCategory;
  description: string;
  image?: string;
  technologies: string[];
  featured?: boolean;
  role?: string;
  organization?: string;
  status?: string;
}

export interface WorkExperience {
  poste: string;
  entreprise: string;
  type_contrat: string;
  periode: string;
  lieu: string;
  description: string;
  stack: string[];
}

export interface GitHubRepository {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
}
