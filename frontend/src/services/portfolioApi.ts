import type { Project, ProjectCategory, WorkExperience } from "../types";

export interface ContactPayload {
  nom: string;
  email: string;
  telephone: string;
  sujet: string;
  message: string;
}

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://api-pacome-sodazindji-a4dsedfrfncaf3dq.belgiumcentral-01.azurewebsites.net";

interface ApiProject {
  id_projet: string;
  titre: string;
  role: string;
  organisation: string;
  description: string;
  categorie: string;
  statut?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

async function fetchCollection<T>(
  path: string,
  isItem: (value: unknown) => value is T,
  signal?: AbortSignal,
): Promise<T[]> {
  const response = await fetch(`${API_BASE_URL}${path}`, { signal });
  if (!response.ok) {
    throw new Error(`Portfolio API responded with ${response.status} for ${path}`);
  }

  const body: unknown = await response.json();
  if (!isRecord(body) || !Array.isArray(body.data) || !body.data.every(isItem)) {
    throw new Error(`Portfolio API returned an invalid response for ${path}`);
  }

  return body.data;
}

function isApiProject(value: unknown): value is ApiProject {
  return (
    isRecord(value) &&
    typeof value.id_projet === "string" &&
    typeof value.titre === "string" &&
    typeof value.role === "string" &&
    typeof value.organisation === "string" &&
    typeof value.description === "string" &&
    typeof value.categorie === "string" &&
    (value.statut === undefined || typeof value.statut === "string")
  );
}

function isWorkExperience(value: unknown): value is WorkExperience {
  return (
    isRecord(value) &&
    typeof value.poste === "string" &&
    typeof value.entreprise === "string" &&
    typeof value.type_contrat === "string" &&
    typeof value.periode === "string" &&
    typeof value.lieu === "string" &&
    typeof value.description === "string" &&
    Array.isArray(value.stack) &&
    value.stack.every((item) => typeof item === "string")
  );
}

function projectCategory(category: string): ProjectCategory {
  const normalized = category.toLocaleLowerCase("fr");
  if (normalized.includes("data") || normalized.includes("ia")) return "data";
  if (normalized.includes("web") || normalized.includes("mobile")) return "web";
  return "consulting";
}

export async function fetchPortfolioProjects(signal?: AbortSignal): Promise<Project[]> {
  const records = await fetchCollection("/api/v1/projets-clients", isApiProject, signal);
  return records.map((project) => ({
    id: project.id_projet,
    title: project.titre,
    category: projectCategory(project.categorie),
    description: project.description,
    technologies: [],
    role: project.role,
    organization: project.organisation,
    status: project.statut,
  }));
}

export function fetchWorkExperiences(signal?: AbortSignal): Promise<WorkExperience[]> {
  return fetchCollection("/api/v1/experiences", isWorkExperience, signal);
}

export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/v1/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Contact API responded with ${response.status}`);
  }
}
