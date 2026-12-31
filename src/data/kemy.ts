import { awards, certifications, education, experiences, projects } from "./fallbackData";

export interface KemyLink {
  label: string;
  href: string;
  internal?: boolean;
  download?: boolean;
}

export interface KemyMessage {
  id: number;
  role: "assistant" | "user";
  content: string;
  links?: KemyLink[];
}

export interface KemyAnswer {
  content: string;
  links?: KemyLink[];
}

const profileLinks = {
  cv: {
    label: "Télécharger le CV",
    href: "/assets/CV_Pacome_Donan_SODAZINDJI_Stage&Alternance.pdf",
    download: true,
  },
  phone: { label: "Appeler Pacôme", href: "tel:+33605837368" },
  email: { label: "Envoyer un e-mail", href: "mailto:comepaco0@gmail.com" },
  whatsapp: { label: "Écrire sur WhatsApp", href: "https://wa.me/33605837368" },
  calendly: { label: "Réserver un rendez-vous", href: "/contact#calendly", internal: true },
  github: { label: "Voir GitHub", href: "https://github.com/Paco-clod" },
  linkedin: {
    label: "Voir LinkedIn",
    href: "https://www.linkedin.com/in/pacome-sodazindji-55a6821b/",
  },
  experience: { label: "Découvrir le parcours", href: "/experience", internal: true },
  projects: { label: "Voir les projets", href: "/projets", internal: true },
  awards: { label: "Voir les distinctions", href: "/distinctions", internal: true },
  education: { label: "Voir les formations", href: "/experience#education", internal: true },
  certifications: {
    label: "Voir les certifications",
    href: "/experience#certifications",
    internal: true,
  },
};

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function hasAny(message: string, terms: string[]): boolean {
  return terms.some((term) => message.includes(term));
}

export function getKemyAnswer(question: string): KemyAnswer {
  const message = normalize(question);

  if (!message) {
    return {
      content:
        "Je peux vous renseigner sur le parcours, les projets, les distinctions, les formations ou les moyens de contacter Pacôme.",
    };
  }

  if (hasAny(message, ["bonjour", "salut", "hello", "bienvenue", "bonsoir"])) {
    return { content: "Bonjour ! Je suis Kemy, l’assistant du portfolio. Que souhaitez-vous savoir ?" };
  }

  if (hasAny(message, ["cv", "curriculum", "resume", "telecharger"])) {
    return {
      content: "Le CV de Pacôme est disponible au téléchargement au format PDF.",
      links: [profileLinks.cv],
    };
  }

  if (hasAny(message, ["appeler", "telephone", "numero", "joindre", "tel"])) {
    return {
      content: "Vous pouvez joindre Pacôme directement au +33 6 05 83 73 68.",
      links: [profileLinks.phone],
    };
  }

  if (hasAny(message, ["email", "e-mail", "courriel"])) {
    return { content: "Vous pouvez contacter Pacôme par e-mail.", links: [profileLinks.email] };
  }

  if (hasAny(message, ["whatsapp", "message"])) {
    return {
      content: "Vous pouvez lui écrire directement sur WhatsApp.",
      links: [profileLinks.whatsapp],
    };
  }

  if (hasAny(message, ["rendez-vous", "rendez vous", "agenda", "calendly", "disponibilite"])) {
    return {
      content: "Vous pouvez réserver un créneau dans l’agenda de Pacôme.",
      links: [profileLinks.calendly],
    };
  }

  if (hasAny(message, ["linkedin", "profil professionnel"])) {
    return { content: "Voici son profil professionnel LinkedIn.", links: [profileLinks.linkedin] };
  }

  if (hasAny(message, ["github", "depot", "code source", "open source"])) {
    return {
      content: "Pacôme publie ses travaux et projets open source sur GitHub.",
      links: [profileLinks.github],
    };
  }

  if (hasAny(message, ["agroclimat", "agriculture", "climat"])) {
    const agroclimat = projects.find((project) => project.id === "agroclimat");
    return {
      content: agroclimat
        ? `${agroclimat.name} est une solution d’aide à la décision utilisant l’IA pour renforcer la résilience agricole face au changement climatique. Le projet a reçu deux 2ᵉ Prix DSI Awards 2024.`
        : "AgroClimat est un projet d’intelligence artificielle dédié à la résilience agricole.",
      links: [profileLinks.projects, profileLinks.awards],
    };
  }

  if (hasAny(message, ["prix", "distinction", "award", "recompense"])) {
    const awardTitles = awards.map((award) => award.title).join(" et ");
    return {
      content: `Les distinctions présentées incluent ${awardTitles}.`,
      links: [profileLinks.awards],
    };
  }

  if (hasAny(message, ["projet", "realisation", "portfolio"])) {
    const projectNames = projects.map((project) => project.name).join(", ");
    return {
      content: `Les projets présentés comprennent ${projectNames}.`,
      links: [profileLinks.projects],
    };
  }

  if (hasAny(message, ["certification", "certificat"])) {
    const certificationNames = certifications
      .slice(0, 4)
      .map((certification) => certification.name)
      .join(", ");
    return {
      content: `Parmi ses certifications : ${certificationNames}.`,
      links: [profileLinks.certifications],
    };
  }

  if (hasAny(message, ["formation", "diplome", "master", "etude", "sorbonne", "scai"])) {
    const currentEducation = education[0];
    const previousEducation = education[1];
    return {
      content: `Pacôme suit actuellement ${currentEducation.degree} à ${currentEducation.institution}. Il est également titulaire d’un ${previousEducation.degree} à ${previousEducation.institution}.`,
      links: [profileLinks.education],
    };
  }

  if (hasAny(message, ["stage", "alternance", "recrut", "opportunite", "emploi"])) {
    return {
      content:
        "Pacôme est disponible pour un stage de Master 1 à partir d’avril 2027, puis une alternance de Master 2 à partir de septembre 2027. Ses domaines d’intérêt incluent la Data Engineering, la Data Science, la Business Intelligence et l’IA.",
      links: [profileLinks.cv, profileLinks.calendly],
    };
  }

  if (hasAny(message, ["experience", "parcours", "mybakup", "gdb", "giz", "lnb", "axi"])) {
    const recentExperiences = experiences
      .slice(0, 3)
      .map((experience) => `${experience.role} chez ${experience.company} (${experience.period})`)
      .join(" ; ");
    return {
      content: `Les expériences mises en avant comprennent : ${recentExperiences}.`,
      links: [profileLinks.experience],
    };
  }

  if (hasAny(message, ["contact", "contacter", "joindre"])) {
    return {
      content: "Vous pouvez contacter Pacôme par e-mail, téléphone ou WhatsApp.",
      links: [profileLinks.email, profileLinks.phone, profileLinks.whatsapp],
    };
  }

  return {
    content:
      "Je ne trouve pas cette information dans les données vérifiées du portfolio. Je peux vous renseigner sur le parcours, les projets, les distinctions, les formations ou les moyens de contact.",
    links: [profileLinks.experience, profileLinks.projects, profileLinks.email],
  };
}