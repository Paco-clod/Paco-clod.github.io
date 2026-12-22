import type { Award, Experience, Project } from "../types/portfolio";

export const experiences: Experience[] = [
  {
    id: "mybakup",
    role: "Ingénieur IA & MLOps",
    company: "Mybakup · Partenariat ESIEE-IT",
    contract: "CDD / Mission entreprise",
    period: "Octobre 2026 — Aujourd’hui",
    location: "Cergy-Pontoise, France · Hybride",
    description:
      "Conception d’un moteur d’analyse de besoins médicaux en langage naturel (AI Intake) et d’un système de Smart Matching entre voyageurs et professionnels de santé.",
    stack: ["Python", "FastAPI", "NLP", "MLOps", "Smart Matching"],
    current: true,
  },
  {
    id: "gdb-si",
    role: "Responsable Système d’Information",
    company: "GDB & Associés",
    contract: "CDD",
    period: "Septembre 2025 — Août 2026",
    location: "Cotonou, Bénin",
    description:
      "Pilotage de la stratégie SI, administration des infrastructures et conduite de projets de transformation, dont la plateforme RH AXI’HOM.",
    stack: ["Gouvernance SI", "Gestion de projet IT", "Infrastructure", "AXI’HOM"],
  },
  {
    id: "consultant-giz-lnb",
    role: "Consultant Digitalisation & Data Analyst",
    company: "GIZ · LNB · K-POLYGONE",
    contract: "Missions de conseil",
    period: "2023 — 2025",
    location: "Bénin",
    description:
      "Dématérialisation des e-services publics pour la GIZ, optimisation des processus RH de la LNB et conception de tableaux de bord décisionnels.",
    stack: ["Power BI", "Digitalisation", "Analyse fonctionnelle", "SQL"],
  },
];

export const projects: Project[] = [
  {
    id: "kora-platform",
    name: "Kora-Platform",
    description:
      "Plateforme de découverte et de streaming dédiée aux contenus produits en Afrique.",
    impact: "Mettre en lumière les créations africaines auprès d’une audience mondiale.",
    category: "Dev Web & Mobile",
    stack: ["TypeScript", "Streaming", "Produit numérique"],
    visibility: "private",
    featured: true,
  },
  {
    id: "mybakup-ai",
    name: "MyBakup AI Intake & Smart Matching",
    description:
      "Prototype IA en deux étapes pour qualifier les besoins médicaux des voyageurs et les mettre en relation avec des praticiens.",
    impact: "Rendre l’orientation santé des voyageurs plus pertinente et plus rapide.",
    category: "Data & IA",
    stack: ["Python", "FastAPI", "NLP", "IA", "MLOps"],
    visibility: "private",
    featured: true,
  },
  {
    id: "agroclimat",
    name: "AgroClimat",
    description:
      "Solution d’aide à la décision utilisant l’IA pour renforcer la résilience agricole face au changement climatique.",
    impact: "Projet lauréat de deux 2ᵉ Prix DSI Awards 2024 : Data Science & IA et Agriculture.",
    category: "Data & IA",
    stack: ["Python", "Data Science", "Machine Learning", "AgriTech"],
    visibility: "open-source",
    githubUrl: "https://github.com/Paco-clod",
    image: "/assets/dsi_awards_agriculture.jpg",
    featured: true,
  },
  {
    id: "axi-hom",
    name: "AXI’HOM",
    description:
      "Plateforme stratégique d’évaluation et d’orientation du capital humain pour accompagner les décisions RH.",
    impact: "Structurer le pilotage du capital humain et l’aide à la décision des organisations.",
    category: "Consulting SI",
    stack: ["SI", "RH", "SaaS", "IA"],
    visibility: "private",
    image: "/assets/axihom-logo-header.avif",
    featured: true,
  },
];

export const awards: Award[] = [
  {
    id: "dsi-data-ia",
    title: "2ᵉ Prix — Data Science & IA",
    organization: "DSI Awards Bénin · Club DSI & EY",
    year: "2024",
    description: "Distinction obtenue pour le projet AgroClimat.",
    image: "/assets/dsi_awards_data_ia.jpg",
    imageAlt: "Trophée du 2ᵉ Prix Data Science & IA des DSI Awards",
  },
  {
    id: "dsi-agriculture",
    title: "2ᵉ Prix — Agriculture",
    organization: "DSI Awards Bénin · Club DSI & EY",
    year: "2024",
    description: "Récompense pour l’impact d’AgroClimat dans le domaine agricole.",
    image: "/assets/dsi_awards_agriculture.jpg",
    imageAlt: "Trophée du 2ᵉ Prix Agriculture des DSI Awards",
  },
  {
    id: "ersuma-ohada",
    title: "Panéliste & communicateur",
    organization: "ERSUMA · OHADA",
    year: "2025–2026",
    description:
      "Intervention au colloque international « L’intelligence artificielle et l’Afrique : regards croisés ».",
    image: "/assets/Attestation_ERSUMA_OHADA.png",
    imageAlt: "Attestation de panéliste et communicateur ERSUMA-OHADA",
  },
];
