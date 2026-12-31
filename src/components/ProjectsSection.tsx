import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { motion } from "framer-motion";
import { projects as fallbackProjects } from "../data/fallbackData";
import type { Project, ProjectCategory } from "../types/portfolio";

interface GitHubRepository {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
}

type ProjectFilter = "Tous" | ProjectCategory;
const filters: ProjectFilter[] = ["Tous", "Data & IA", "Dev Web & Mobile", "Consulting SI"];

function isGitHubRepository(value: unknown): value is GitHubRepository {
  if (typeof value !== "object" || value === null) return false;
  const repository = value as Record<string, unknown>;
  return typeof repository.id === "number"
    && typeof repository.name === "string"
    && typeof repository.html_url === "string"
    && (typeof repository.description === "string" || repository.description === null)
    && (typeof repository.language === "string" || repository.language === null)
    && typeof repository.fork === "boolean";
}

function repositoryCategory(language: string | null): ProjectCategory {
  if (language === "TypeScript" || language === "JavaScript" || language === "HTML" || language === "CSS") {
    return "Dev Web & Mobile";
  }
  if (language === "Python" || language === "Jupyter Notebook" || language === "R") {
    return "Data & IA";
  }
  return "Consulting SI";
}

/** Présente les projets validés et complète le catalogue par les dépôts publics GitHub. */
function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Tous");
  const [repositories, setRepositories] = useState<Project[]>([]);
  const [githubState, setGithubState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.github.com/users/Paco-clod/repos?sort=updated&per_page=100", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`);
        const payload: unknown = await response.json();
        if (!Array.isArray(payload) || !payload.every(isGitHubRepository)) {
          throw new Error("GitHub API returned an invalid repository list");
        }
        const mapped: Project[] = payload
          .filter((repository) => !repository.fork)
          .map((repository) => ({
            id: `github-${repository.id}`,
            name: repository.name,
            description: repository.description ?? "Dépôt public — consultez le code et les détails du projet.",
            impact: "Code source ouvert à la consultation et aux contributions.",
            category: repositoryCategory(repository.language),
            stack: repository.language ? [repository.language] : ["Open Source"],
            visibility: "open-source",
            githubUrl: repository.html_url,
          }));
        setRepositories(mapped);
        setGithubState("ready");
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.error("Impossible de charger les dépôts GitHub publics.", error);
        setGithubState("error");
      });
    return () => controller.abort();
  }, []);

  const allProjects = useMemo(() => {
    const unique = new Map<string, Project>();
    for (const project of [...fallbackProjects, ...repositories]) {
      const key = project.name.toLocaleLowerCase("fr");
      const existing = unique.get(key);
      unique.set(key, existing
        ? { ...project, ...existing, githubUrl: existing.githubUrl ?? project.githubUrl, links: existing.links ?? project.links }
        : project);
    }
    return [...unique.values()];
  }, [repositories]);
  const visibleProjects = allProjects.filter((project) => activeFilter === "Tous" || project.category === activeFilter);

  return (
    <section className="bg-white px-6 py-24 dark:bg-slate-950 sm:px-8" id="projets">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-900 dark:text-blue-400">Sélection de réalisations</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">Des projets ancrés dans le réel.</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">Produits privés et projets publics, avec un objectif commun : créer une valeur mesurable.</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer les projets">
            {filters.map((filter) => (
              <button
                aria-pressed={activeFilter === filter}
                className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${activeFilter === filter ? "border-blue-900 bg-blue-900 text-white dark:border-blue-600 dark:bg-blue-600" : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500"}`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <motion.article
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 dark:hover:shadow-blue-950/10"
              initial={{ opacity: 0, y: 16 }}
              key={project.id}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: (index % 3) * 0.06 }}
            >
              {project.image && <img alt="" className="h-44 w-full border-b border-slate-200 object-cover dark:border-slate-800" loading="lazy" src={project.image} />}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">{project.category}</span>
                  {project.visibility === "private" ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300"><LockKeyhole size={13} /> Dépôt Privé</span>
                  ) : (
                    <a className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-700 dark:text-emerald-300 dark:hover:text-emerald-200" href={project.githubUrl} rel="noreferrer" target="_blank">
                      Open Source <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-slate-100">{project.name}</h3>
                <p className="mt-3 flex-1 leading-7 text-slate-600 dark:text-slate-400">{project.description}</p>
                <p className="mt-4 border-l-2 border-blue-900 pl-3 text-sm leading-6 text-slate-700 dark:border-blue-500 dark:text-slate-300">{project.impact}</p>
                {project.links && project.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <a
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-blue-900 transition hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-950/40"
                        href={link.href}
                        key={link.href}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {link.label} <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                )}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((technology) => <span className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200" key={technology}>{technology}</span>)}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        {githubState === "loading" && <p className="mt-6 text-sm text-slate-500" role="status">Chargement des dépôts publics GitHub…</p>}
        {githubState === "error" && <p className="mt-6 text-sm text-slate-600 dark:text-slate-400" role="status">Les projets sélectionnés restent disponibles ; les dépôts GitHub n’ont pas pu être chargés.</p>}
      </div>
    </section>
  );
}

export default ProjectsSection;
