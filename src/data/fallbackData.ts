import type { Award, Certification, Education, Experience, Project } from "../types/portfolio";

export const experiences: Experience[] = [
  {
    id: "mybakup",
    type: "professional",
    role: "Ingénieur IA & MLOps",
    company: "Mybakup · Partenariat ESIEE-IT",
    contract: "CDD / Mission entreprise",
    period: "Oct. 2026 — Aujourd’hui",
    location: "Cergy-Pontoise, France · Hybride",
    description:
      "Conception d’un moteur d’analyse de besoins médicaux en langage naturel (AI Intake) et d’un système de Smart Matching entre voyageurs et professionnels de santé.",
    stack: ["Python", "FastAPI", "NLP", "MLOps", "Smart Matching"],
    current: true,
  },
  {
    id: "waouh-giz",
    type: "professional",
    role: "Consultant en digitalisation des e-services",
    company: "WAOUH MONDE SARL · Mission GIZ (Coopération allemande)",
    contract: "Mission · 5 mois",
    period: "Oct. 2025 — Fév. 2026",
    location: "Cotonou, Bénin",
    description:
      "Analyse des besoins et processus de quatre ministères, cadrage de la dématérialisation des services publics, sécurisation des accès et échanges, et formation des agents publics.",
    stack: ["Analyse des processus", "E-services", "Sécurité", "Formation"],
  },
  {
    id: "gdb-si",
    type: "professional",
    role: "Responsable Système d’Information",
    company: "GDB & Associés",
    contract: "CDD · 12 mois",
    period: "Sept. 2025 — Août 2026",
    location: "Cotonou, Bénin",
    description:
      "Pilotage d’AXI’HOM (SaaS RH doté d’IA, plus de 100 tests, Trophées Republik RH 2026), direction du SI (parc, ERP Odoo, sécurité des données) et production d’indicateurs d’aide à la décision pour un investissement hôtelier.",
    stack: ["Gouvernance SI", "ERP Odoo", "Sécurité", "AXI’HOM", "BI"],
  },
  {
    id: "waouh-lnb",
    type: "professional",
    role: "Consultant en digitalisation RH",
    company: "WAOUH MONDE SARL · Mission Loterie Nationale du Bénin (LNB)",
    contract: "Mission · 4 mois",
    period: "Janv. 2025 — Avr. 2025",
    location: "Bénin",
    description:
      "Diagnostic des processus RH, définition d’une feuille de route de digitalisation, paramétrage d’une application RH et formation des agents.",
    stack: ["Diagnostic RH", "Digitalisation", "Application RH", "Formation"],
  },
  {
    id: "gdb-assistant",
    type: "professional",
    role: "Assistant technique en transformation numérique",
    company: "GDB & Associés",
    contract: "2 ans et 6 mois",
    period: "Fév. 2023 — Août 2025",
    location: "Cotonou, Bénin",
    description:
      "Pilotage de trois portefeuilles de projets IT jusqu’à leur mise en œuvre et reporting des délais et coûts à la direction.",
    stack: ["Pilotage IT", "Transformation numérique", "Reporting"],
  },
];

export const internships: Experience[] = [
  {
    id: "scai-internship",
    type: "internship",
    role: "Stagiaire en Intelligence Artificielle",
    company: "Sorbonne Université — SCAI (Sorbonne Cluster for Artificial Intelligence)",
    contract: "Stage · 6 mois",
    period: "Avr. 2024 — Sept. 2024",
    location: "Paris, France",
    description:
      "Développement de modèles de Machine Learning supervisé et non supervisé en Python, validés dans le cadre de la certification IA 360.",
    stack: ["Python", "Machine Learning", "Apprentissage supervisé", "Apprentissage non supervisé"],
  },
];

export const education: Education[] = [
  {
    id: "master-esiee",
    degree: "Master 1 Expert en Ingénierie Informatique — parcours Big Data & Intelligence Artificielle",
    institution: "ESIEE-IT",
    period: "2026 — 2027 · En cours",
    location: "Pontoise, France",
    detail: "Formation supérieure en Big Data, intelligence artificielle et ingénierie informatique.",
  },
  {
    id: "licence-ucao",
    degree: "Licence en Génie Télécoms et TIC",
    institution: "Université Catholique de l’Afrique de l’Ouest (UCAO), EGEI",
    period: "2019 — 2022",
    location: "Cotonou, Bénin",
    detail: "Licence en Génie Télécoms et Technologies de l’Information et de la Communication.",
  },
];

export const certifications: Certification[] = [
  { id: "pmi-cpmai", name: "Introduction PMI-CPMAI (Certified Professional in Managing AI)", issuer: "Project Management Institute", date: "Juillet 2026", certificateUrl: "/assets/CERTIFICATE INTRO CPMAI.pdf" },
  { id: "ibm-python-data-engineering", name: "Python Project for Data Engineering", issuer: "IBM / Coursera", date: "Juin 2026", certificateUrl: "/assets/Coursera RB8AOUJPCYXC.pdf" },
  { id: "ibm-data-analyst", name: "IBM Data Analyst — certificat professionnel (11 cours)", issuer: "IBM / Coursera", date: "Mai 2025", certificateUrl: "/assets/IBM_Coursera YN0I27FB6GGB.pdf" },
  { id: "microsoft-business-analysis", name: "Business Analysis Fundamentals", issuer: "Microsoft", date: "Décembre 2024", certificateUrl: "/assets/Coursera 1E39Y4Y37CZK.pdf" },
  { id: "sorbonne-ia-360", name: "Intelligence Artificielle 360", issuer: "Sorbonne Université", date: "Septembre 2024", certificateUrl: "/assets/Certificat IA Sorbone Université et ADSC.pdf" },
  { id: "openclassrooms-power-bi", name: "Réalisez des dashboards avec Power BI", issuer: "OpenClassrooms", date: "Mai 2024", certificateUrl: "/assets/Certificat_Data_BI_BA_SODAZINDJI_Pacôme.pdf" },
  { id: "isheero-data-analyst", name: "Data Analyst", issuer: "iSHEERO", date: "Juin 2023", certificateUrl: "/assets/50 ATUT 2023 Data Analyst.pdf" },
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
    title: "Panéliste & Communicateur",
    organization: "ERSUMA · OHADA",
    year: "2025–2026",
    description:
      "Intervention au colloque international « L’intelligence artificielle et l’Afrique : regards croisés ».",
    image: "/assets/Attestation_ERSUMA_OHADA.png",
    imageAlt: "Attestation de panéliste et communicateur ERSUMA-OHADA",
  },
];
