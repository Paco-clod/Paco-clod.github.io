import type {
  Award,
  Certification,
  Education,
  Experience,
  Language,
  PortfolioProfile,
  ProfessionalReference,
  Project,
  SkillCategory,
} from "../types/portfolio";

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
    company: "GIZ · Coopération allemande",
    contract: "Mission · 4,5 mois",
    period: "15 oct. 2025 — 28 fév. 2026",
    location: "Cotonou, Bénin",
    description:
      "Analyse des processus métier des ministères MJL, MAEP, MTFP et MS, accompagnement de la dématérialisation des services publics, gestion des accès et permissions, sécurité inter-systèmes et protection des données personnelles.",
    stack: ["Analyse des processus", "E-services", "Gestion des accès", "Cybersécurité", "Protection des données"],
  },
  {
    id: "gdb-si",
    type: "professional",
    role: "Responsable Système d’Information & BI",
    company: "GDB & ASSOCIÉS",
    contract: "Responsabilité SI & BI · collaboration depuis fév. 2023",
    period: "Depuis sept. 2025",
    location: "Cotonou, Bénin",
    description:
      "Pilotage des projets IT et clients, plan de communication digitale, veille et sécurisation des messageries professionnelles, et création de tableaux de bord web et réseaux sociaux (Facebook, LinkedIn, Instagram). AXI’HOM, solution RH portée par GDB, a été représentée aux Trophées Republik RH 2026 en France.",
    stack: ["Gouvernance SI", "Business Intelligence", "Communication digitale", "ERP Odoo", "Sécurité", "AXI’HOM"],
    missions: [
      {
        title: "Étude de marché et faisabilité d’un complexe hôtelier à Azowlissè",
        context: "Polygone Properties · 2023",
        description: "Conception d’un outil de collecte, analyse exploratoire des données (EDA), tableau de bord KPI et rapport synthétique.",
      },
      {
        title: "Programme Étudiants Asuka 3.0",
        context: "As Word Tech · 2023",
        description: "Mise en place d’un outil de collecte, EDA, tableau de bord KPI et rapport synthétique.",
      },
      {
        title: "Enquête de satisfaction du personnel",
        context: "Ministère de la Justice et de la Législation",
        description: "Collecte des réponses, EDA, tableau de bord KPI et rapport synthétique.",
      },
      {
        title: "Congrès Panafricain des Maladies Neuromusculaires (COPMAN 2025)",
        description: "Appui technique et logistique, réalisation du site web et contribution à la communication de l’événement.",
      },
    ],
    current: true,
  },
  {
    id: "waouh-lnb",
    type: "professional",
    role: "Consultant en digitalisation RH",
    company: "Loterie Nationale du Bénin S.A. (LNB)",
    contract: "Mission de conseil",
    period: "13 janv. 2025 — 13 avr. 2025",
    location: "Cotonou, Bénin",
    description:
      "Diagnostic et optimisation des processus RH, conception d’outils numériques de gestion du personnel, du recrutement et de la formation, et dématérialisation des procédures administratives.",
    stack: ["Diagnostic RH", "Gestion du personnel", "Recrutement", "Formation", "Dématérialisation"],
  },
  {
    id: "gdb-assistant",
    type: "professional",
    role: "Assistant technique en transformation numérique",
    company: "GDB & Associés",
    contract: "Mission à temps plein",
    period: "3 fév. 2023 — 3 août 2025",
    location: "Cotonou, Bénin",
    description:
      "Pilotage des projets IT de GDB & ASSOCIÉS, APG DEO GRATIAS et du Portfolio de la DG, gestion du parc informatique, maintenance logicielle et administration des outils ERP/Odoo.",
    stack: ["Pilotage IT", "Transformation numérique", "Gestion de parc", "Maintenance logicielle", "ERP/Odoo"],
  },
];

export const internships: Experience[] = [
  {
    id: "scai-internship",
    type: "internship",
    role: "Stagiaire en Intelligence Artificielle",
    company: "Sorbonne Université — SCAI & ADSC (Sorbonne Center for Artificial Intelligence)",
    contract: "Stage · 6 mois",
    period: "Avr. 2024 — Sept. 2024",
    location: "Paris, France & Cotonou, Bénin",
    description:
      "Formation pratique en Python Data Science et IA : Machine Learning supervisé et non supervisé, initiation au Deep Learning et à l’IA générative, SQL, EDA, Data Wrangling et Mining, BI et storytelling. Le stage couvrait aussi le management de projet, l’UX, la stratégie digitale, le droit du numérique et la réglementation de l’IA.",
    stack: ["Python", "Machine Learning", "Deep Learning", "IA générative", "SQL", "EDA", "BI & storytelling", "UX", "Droit du numérique"],
  },
  {
    id: "citech-internship",
    type: "internship",
    role: "Stagiaire académique en Système Informatique & Programmation web",
    company: "CITECH-SARL",
    contract: "Stage académique",
    period: "14 fév. — 25 mai 2022",
    location: "Abomey-Calavi, Bénin",
    description:
      "Développement web, administration de bases de données et de serveurs, conception et intégration d’API, et découverte des réseaux informatiques.",
    stack: ["Développement web", "Bases de données", "Administration serveurs", "API", "Réseaux"],
  },
  {
    id: "adesti-internship",
    type: "internship",
    role: "Stagiaire académique en Électronique Programmée & IoT",
    company: "ONG-ADESTI",
    contract: "Stage académique",
    period: "25 août — 6 oct. 2021",
    location: "Cotonou, Bénin",
    description:
      "Initiation aux objets connectés, capteurs et actionneurs, programmation Arduino, développement web et gestion de bases de données.",
    stack: ["IoT", "Capteurs & actionneurs", "Arduino", "Développement web", "Bases de données"],
  },
];

export const education: Education[] = [
  {
    id: "master-esiee",
    degree: "Master 1 Expert en Ingénierie Informatique et Innovation Numérique — Big Data & IA",
    institution: "ESIEE-IT",
    period: "2026 — 2027 · En cours",
    location: "Pontoise, France",
    detail: "Formation en cours en Big Data, intelligence artificielle et ingénierie informatique. Recherche d’un stage à partir d’avril 2027, puis d’une alternance en Master 2 à partir de septembre 2027.",
  },
  {
    id: "licence-ucao",
    degree: "Licence en Génie Télécoms et TIC",
    institution: "Université Catholique de l’Afrique de l’Ouest (UCAO), EGEI",
    period: "2019 — 2022",
    location: "Cotonou, Bénin",
    detail: "Licence en Génie Télécoms et TIC, spécialité Sciences de l’ingénieur.",
    certificateUrl: "/assets/Attestation de réussite Licence.pdf",
  },
  {
    id: "bac-krake-plage",
    degree: "Baccalauréat série D — Biologie, Mathématiques, Physique-Chimie-Technologie (PCT)",
    institution: "CEG Krake-Plage",
    period: "2012 — 2019",
    location: "Porto-Novo, Bénin",
    detail: "Formation secondaire scientifique, série D.",
  },
];

export const certifications: Certification[] = [
  { id: "pmi-cpmai", name: "Introduction PMI-CPMAI (Certified Professional in Managing AI)", issuer: "Project Management Institute", date: "Juillet 2026", certificateUrl: "/assets/CERTIFICATE INTRO CPMAI.pdf" },
  { id: "ibm-python-data-engineering", name: "Python Project for Data Engineering", issuer: "IBM / Coursera", date: "Juin 2026", certificateUrl: "/assets/Coursera RB8AOUJPCYXC.pdf" },
  { id: "ibm-data-analyst", name: "Certificat Professionnel IBM Data Analyst (11 cours)", issuer: "IBM / Coursera", date: "Novembre 2024 — Mai 2025", certificateUrl: "/assets/IBM_Coursera YN0I27FB6GGB.pdf" },
  { id: "microsoft-business-analysis", name: "Business Analysis Fundamentals", issuer: "Microsoft", date: "Décembre 2024", certificateUrl: "/assets/Coursera 1E39Y4Y37CZK.pdf" },
  { id: "sorbonne-ia-360", name: "Intelligence Artificielle 360", issuer: "Sorbonne Université · SCAI & ADSC", date: "Avril — Septembre 2024", certificateUrl: "/assets/Certificat IA Sorbone Université et ADSC.pdf" },
  { id: "openclassrooms-power-bi", name: "Réalisez des dashboards avec Power BI", issuer: "OpenClassrooms", date: "Mai 2024", certificateUrl: "/assets/6289516621.pdf" },
  { id: "isheero-data-analyst", name: "Certificat Data Analyste", issuer: "Africa TechUp Tour · iSHEERO", date: "Février — Juin 2023", certificateUrl: "/assets/50 ATUT 2023 Data Analyst.pdf" },
];

export const profile: PortfolioProfile = {
  fullName: "Pacôme Donan SODAZINDJI",
  dateOfBirth: "09/05/2000",
  nationality: "Béninoise",
  location: "95190 Goussainville, Île-de-France, France",
  story:
    "Mon parcours s’est construit entre le Bénin et l’Île-de-France. Après un parcours secondaire scientifique en série D au CEG Krake-Plage, à Porto-Novo (2012–2019), j’ai poursuivi une Licence en Génie Télécoms et TIC à l’UCAO-EGEI (2019–2022). Mes premiers stages, à l’ONG-ADESTI en 2021 puis chez CITECH-SARL en 2022, m’ont fait découvrir l’IoT, l’électronique programmée, le développement web, les bases de données et les systèmes informatiques. En février 2023, j’ai rejoint GDB & ASSOCIÉS comme assistant technique en transformation numérique, avant d’évoluer vers la responsabilité du Système d’Information et de la Business Intelligence en septembre 2025. En parallèle, j’ai obtenu la certification Data Analyst d’iSHEERO en 2023, suivi le programme IA 360 de Sorbonne Université, SCAI et ADSC en 2024, puis le certificat professionnel IBM Data Analyst entre novembre 2024 et mai 2025. En novembre 2024, le projet AgroClimat a reçu deux 2e Prix aux DSI Awards, en Data Science & IA et en Agriculture. En 2025, j’ai contribué à la digitalisation RH de la Loterie Nationale du Bénin, puis à la dématérialisation des e-services ministériels pour la GIZ d’octobre 2025 à février 2026. J’ai également piloté des projets SI et BI, dont AXI’HOM, représenté aux Trophées Republik RH 2026 en France. Aujourd’hui, je poursuis un Master 1 Big Data & IA à ESIEE-IT, à Pontoise, et recherche un stage à partir d’avril 2027 ainsi qu’une alternance de Master 2 à partir de septembre 2027.",
  email: { label: "E-mail", value: "comepaco0@gmail.com", href: "mailto:comepaco0@gmail.com" },
  phones: [
    { label: "France", value: "+33 6 05 83 73 68", href: "tel:+33605837368" },
    { label: "Bénin", value: "+229 01 96 68 93 25", href: "tel:+2290196689325" },
    { label: "Bénin", value: "+229 01 97 76 37 61", href: "tel:+2290197763761" },
  ],
  linkedin: {
    label: "LinkedIn · Donan Pacôme SODAZINDJI",
    value: "Donan Pacôme SODAZINDJI",
    href: "https://www.linkedin.com/in/pacome-sodazindji-55a6821b3/",
  },
  github: { label: "GitHub · Paco-clod", value: "Paco-clod", href: "https://github.com/Paco-clod" },
};

export const technicalSkills: SkillCategory[] = [
  {
    name: "Data Science, IA & ML",
    skills: ["Python for Data", "Machine Learning", "Data Science", "Data Mining", "Data Wrangling", "EDA", "Scikit-learn", "NumPy", "Pandas", "SciPy", "Matplotlib", "OpenCV", "NLP", "LLM", "RAG", "Fine-tuning", "IA agentique (tool calling)", "Vision par ordinateur", "Streamlit"],
  },
  {
    name: "Data Engineering & BI",
    skills: ["SQL", "NoSQL", "Spark SQL", "DuckDB", "ETL", "Data Warehouse", "OLAP", "Microsoft Power BI", "Tableau", "Google Looker Studio", "IBM Cognos Analytics", "Google Analytics", "Excel", "Dashboards & Reporting"],
  },
  {
    name: "Développement & API",
    skills: ["Java", "React", "JavaScript", "TypeScript", "PHP", "C", "Bootstrap", "FastAPI", "API Gemini", "API REST (Facebook, Twitter, WhatsApp)"],
  },
  {
    name: "Cloud, Systèmes & DevOps",
    skills: ["AWS", "Azure", "OVHCloud", "Hostinger", "Linux (Ubuntu, Ubuntu Server)", "Windows 7/8/10/11", "Git", "GitHub", "MongoDB", "llama.cpp", "Make", "No-code / low-code", "Microsoft 365", "ERP/Odoo"],
  },
  {
    name: "Gestion de projet & gouvernance",
    skills: ["Business Analysis", "Pilotage de projets IT", "Conduite du changement", "RGPD"],
  },
];

export const languages: Language[] = [
  { name: "Français", level: "Langue maternelle", detail: "Maîtrise orale et écrite." },
  { name: "Anglais", level: "A2 · compréhension écrite/orale et expression écrite", detail: "Expression orale : A1." },
];

export const interests = ["Voyage", "Football", "Basket", "Randonnée", "Jeux vidéo"];

export const references: ProfessionalReference[] = [
  {
    id: "gnanki-dokoto",
    name: "Mme Gnanki DOKOTO",
    title: "DG GDB & ASSOCIÉS · Assistante du Garde des Sceaux · Coordinatrice Générale CEProFiE",
    phones: [{ label: "Téléphone", value: "+33 6 68 54 36 66", href: "tel:+33668543666" }],
    emails: [
      { label: "E-mail GDB", value: "d.gnanki@gdbetassocies.com", href: "mailto:d.gnanki@gdbetassocies.com" },
      { label: "E-mail institutionnel", value: "gdokoto@gouv.bj", href: "mailto:gdokoto@gouv.bj" },
    ],
  },
  {
    id: "caroline-attignon",
    name: "Mme Caroline ATTIGNON",
    title: "Directrice Associée GDB & ASSOCIÉS",
    phones: [{ label: "Téléphone", value: "+33 6 36 37 30 41", href: "tel:+33636373041" }],
    emails: [
      { label: "E-mail GDB", value: "a.caroline@gdbetassocies.com", href: "mailto:a.caroline@gdbetassocies.com" },
      { label: "E-mail APG", value: "caroline@apg-deo-gratias.com", href: "mailto:caroline@apg-deo-gratias.com" },
    ],
  },
  {
    id: "abdou-ambarka",
    name: "Dr Abdou Ambarka",
    title: "Responsable Infrastructures Numériques & Campus Cotonou ADSC",
    phones: [{ label: "Téléphone", value: "+229 01 62 83 87 31", href: "tel:+2290162838731" }],
    emails: [{ label: "E-mail", value: "aambarka@semecity.com", href: "mailto:aambarka@semecity.com" }],
  },
  {
    id: "thierry-rock-jossou",
    name: "Dr Thierry Rock JOSSOU",
    title: "Chargé des programmes de formation et de recherche en IA ADSC",
    phones: [{ label: "Téléphone", value: "+229 01 97 12 20 19", href: "tel:+2290197122019" }],
    emails: [{ label: "E-mail", value: "tjossou@semecity.com", href: "mailto:tjossou@semecity.com" }],
  },
  {
    id: "clea-amoussou",
    name: "Mme Cléa AMOUSSOU",
    title: "Cheffe de Projet GDB & ASSOCIÉS",
    phones: [{ label: "Téléphone", value: "+229 01 97 68 55 70", href: "tel:+2290197685570" }],
    emails: [{ label: "E-mail", value: "clea.amoussou@gdbconsulting.eu", href: "mailto:clea.amoussou@gdbconsulting.eu" }],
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
    links: [{ label: "Tester AgroClimat", href: "https://agroclimat.streamlit.app/" }],
    image: "/assets/dsi_awards_agriculture.jpg",
    featured: true,
  },
  {
    id: "credit-scoring-segmentation",
    name: "Credit-Scoring-and-Segmentation",
    description: "Projet de scoring de crédit et de segmentation pour analyser le risque et éclairer les décisions financières.",
    impact: "Transformer les données clients en indicateurs de risque et segments exploitables.",
    category: "Data & IA",
    stack: ["Python", "Data Science", "Scikit-learn", "Segmentation"],
    visibility: "open-source",
    githubUrl: "https://github.com/Paco-clod/Credit-Scoring-and-Segmentation",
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
    links: [
      { label: "axi-hom.com", href: "https://axi-hom.com" },
      { label: "axi-hom.ai", href: "https://axi-hom.ai" },
      { label: "axi-hom.net", href: "https://axi-hom.net" },
    ],
    image: "/assets/axihom-logo-header.avif",
    featured: true,
  },
  {
    id: "copman-2025",
    name: "COPMAN 2025",
    description: "Contribution au Congrès Panafricain des Maladies Neuromusculaires : appui technique et logistique, site web et communication.",
    impact: "Accompagner la présence numérique et l’organisation d’un congrès panafricain de santé.",
    category: "Consulting SI",
    stack: ["Site web", "Communication", "Appui technique", "Logistique"],
    visibility: "private",
    featured: true,
  },
];

export const awards: Award[] = [
  {
    id: "dsi-data-ia",
    title: "2ᵉ Prix DSI Awards 2024 — Catégorie Data Science & IA",
    organization: "Club des DSI du Bénin",
    year: "Novembre 2024",
    description: "Distinction obtenue pour le projet AgroClimat.",
    image: "/assets/dsi_awards_data_ia.jpg",
    imageAlt: "Trophée du 2ᵉ Prix Data Science & IA des DSI Awards",
  },
  {
    id: "dsi-agriculture",
    title: "2ᵉ Prix DSI Awards 2024 — Catégorie Agriculture",
    organization: "Club des DSI du Bénin",
    year: "Novembre 2024",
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
