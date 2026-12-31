import { useEffect, useState } from "react";
import { Award, BriefcaseBusiness, Download, ExternalLink, GraduationCap, Heart, Languages, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import ExperienceSection from "../components/ExperienceSection";
import { certifications, education, interests, internships, languages, profile, references, technicalSkills } from "../data/fallbackData";

const sectionTabs = [
  { id: "story", label: "Mon histoire" },
  { id: "professional", label: "Expériences" },
  { id: "internships", label: "Stages" },
  { id: "education", label: "Diplômes & formations" },
  { id: "certifications", label: "Certifications" },
  { id: "skills", label: "Compétences" },
  { id: "languages-interests", label: "Langues & intérêts" },
  { id: "references", label: "Référents" },
];

function getInstitutionMark(issuer: string) {
  const normalizedIssuer = issuer.toLowerCase();

  if (normalizedIssuer.includes("sorbonne")) return { label: "SU", color: "text-blue-900" };
  if (normalizedIssuer.includes("ibm")) return { label: "IBM", color: "text-[#0F62FE]" };
  if (normalizedIssuer.includes("project management institute") || normalizedIssuer.includes("pmi")) {
    return { label: "PMI", color: "text-blue-900" };
  }
  if (normalizedIssuer.includes("microsoft")) return { label: "MS", color: "text-slate-800" };
  if (normalizedIssuer.includes("google")) return { label: "G", color: "text-[#4285F4]" };
  if (normalizedIssuer.includes("coursera")) return { label: "Co", color: "text-blue-700" };
  if (normalizedIssuer.includes("udemy")) return { label: "U", color: "text-[#A435F0]" };
  if (normalizedIssuer.includes("openclassrooms")) return { label: "OC", color: "text-orange-600" };
  if (normalizedIssuer.includes("isheero")) return { label: "iS", color: "text-emerald-700" };

  const label = issuer
    .split(/[\s/]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  return { label: label || "?", color: "text-slate-700 dark:text-slate-200" };
}

/** Presents the CV in four distinct sections: jobs, internship, education, and certifications. */
function ExperiencePage() {
  const [activeSection, setActiveSection] = useState("story");

  useEffect(() => {
    const sections = sectionTabs
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
        if (activeEntry) setActiveSection(activeEntry.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
  }

  return (
    <>
      <section className="bg-slate-50 px-6 py-16 dark:bg-slate-950 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Parcours & qualifications</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">Expériences, formations et expertises.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">Mon parcours détaillé, mes réalisations, mes compétences et les personnes qui peuvent témoigner de mon travail.</p>
        </div>
      </section>

      <nav className="sticky top-20 z-30 border-y border-slate-200 bg-white/95 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95" aria-label="Sections du parcours">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2 py-3">
          {sectionTabs.map(({ id, label }) => (
            <button
              aria-current={activeSection === id ? "location" : undefined}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${activeSection === id ? "border-blue-900 bg-blue-900 text-white dark:border-blue-600 dark:bg-blue-600" : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:text-blue-300"}`}
              onClick={() => scrollToSection(id)}
              key={id}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      <section className="scroll-mt-32 bg-white px-6 py-20 dark:bg-slate-950 sm:px-8" id="story">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Mon histoire</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">Du Bénin à l’Île-de-France</h2>
            <p className="mt-5 leading-8 text-slate-600 dark:text-slate-400">{profile.story}</p>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100"><UserRound className="text-blue-900 dark:text-blue-400" size={19} />Identité</h3>
            <dl className="mt-5 space-y-4 text-sm">
              <div><dt className="font-semibold text-slate-500 dark:text-slate-400">Nom</dt><dd className="mt-1 text-slate-800 dark:text-slate-200">{profile.fullName}</dd></div>
              <div><dt className="font-semibold text-slate-500 dark:text-slate-400">Né le</dt><dd className="mt-1 text-slate-800 dark:text-slate-200">{profile.dateOfBirth}</dd></div>
              <div><dt className="font-semibold text-slate-500 dark:text-slate-400">Nationalité</dt><dd className="mt-1 text-slate-800 dark:text-slate-200">{profile.nationality}</dd></div>
              <div><dt className="font-semibold text-slate-500 dark:text-slate-400">Localisation</dt><dd className="mt-1 text-slate-800 dark:text-slate-200">{profile.location}</dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <ExperienceSection />

      <section className="scroll-mt-32 bg-white px-6 py-20 dark:bg-slate-950 sm:px-8" id="internships">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Section 2</p>
            <h2 className="mt-3 flex items-center gap-3 text-3xl font-bold text-slate-900 dark:text-slate-100"><BriefcaseBusiness className="text-blue-900 dark:text-blue-400" />Stages</h2>
          </div>
          <div className="space-y-5">
            {internships.map((entry) => (
              <motion.article
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8"
                initial={{ opacity: 0, y: 12 }}
                key={entry.id}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <p className="text-sm font-semibold text-blue-900 dark:text-blue-400">{entry.period} · {entry.contract}</p>
                <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100">{entry.role}</h3>
                <p className="mt-1 font-medium text-slate-700 dark:text-slate-300">{entry.company}</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"><MapPin size={15} />{entry.location}</p>
                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">{entry.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.stack.map((item) => <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200" key={item}>{item}</span>)}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="scroll-mt-32 border-y border-slate-200 bg-slate-50 px-6 py-20 dark:border-slate-800 dark:bg-slate-900/30 sm:px-8" id="education">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Section 3</p>
            <h2 className="mt-3 flex items-center gap-3 text-3xl font-bold text-slate-900 dark:text-slate-100"><GraduationCap className="text-blue-900 dark:text-blue-400" />Diplômes & formations</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {education.map((item) => (
              <motion.article
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                initial={{ opacity: 0, y: 12 }}
                key={item.id}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
              >
                {item.certificateUrl && (() => {
                  const certificateUrl = encodeURI(item.certificateUrl);
                  return (
                    <div className="mb-4 flex flex-wrap gap-2">
                      <a className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-800 dark:bg-blue-700 dark:hover:bg-blue-600" href={certificateUrl} rel="noopener noreferrer" target="_blank"><ExternalLink size={16} />Voir le justificatif</a>
                      <a className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800" download href={certificateUrl}><Download size={16} />Télécharger</a>
                    </div>
                  );
                })()}
                <p className="text-sm font-semibold text-blue-900 dark:text-blue-400">{item.period}</p>
                <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-slate-100">{item.degree}</h3>
                <p className="mt-2 font-medium text-slate-700 dark:text-slate-300">{item.institution}</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"><MapPin size={15} />{item.location}</p>
                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">{item.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="scroll-mt-32 bg-white px-6 py-20 dark:bg-slate-950 sm:px-8" id="certifications">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Section 4</p>
            <h2 className="mt-3 flex items-center gap-3 text-3xl font-bold text-slate-900 dark:text-slate-100"><Award className="text-blue-900 dark:text-blue-400" />Certifications</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((item) => {
              const certificateUrl = item.certificateUrl ? encodeURI(item.certificateUrl) : undefined;
              const institutionMark = getInstitutionMark(item.issuer);

              return (
                <motion.article
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                  initial={{ opacity: 0, y: 10 }}
                  key={item.id}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <span
                    aria-label={`${item.issuer} — monogramme`}
                    className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 dark:border-slate-700"
                    role="img"
                  >
                    <span className={`text-xs font-black tracking-tight ${institutionMark.color}`}>{institutionMark.label}</span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-900 dark:text-blue-400">{item.date}</p>
                    <h3 className="mt-1 font-bold text-slate-900 dark:text-slate-100">{item.name}</h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{item.issuer}</p>
                    {certificateUrl && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        <a
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-800 dark:bg-blue-700 dark:hover:bg-blue-600"
                          href={certificateUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          <ExternalLink size={16} /> Voir
                        </a>
                        <a
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                          download
                          href={certificateUrl}
                        >
                          <Download size={16} /> Télécharger
                        </a>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="scroll-mt-32 border-y border-slate-200 bg-slate-50 px-6 py-20 dark:border-slate-800 dark:bg-slate-900/30 sm:px-8" id="skills">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Expertises</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-slate-100">Compétences techniques</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {technicalSkills.map((group) => (
              <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900" key={group.name}>
                <h3 className="font-bold text-slate-900 dark:text-slate-100">{group.name}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300" key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="scroll-mt-32 bg-white px-6 py-20 dark:bg-slate-950 sm:px-8" id="languages-interests">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-slate-900 dark:text-slate-100"><Languages className="text-blue-900 dark:text-blue-400" />Langues</h2>
            <div className="mt-5 space-y-4">
              {languages.map((language) => (
                <article className="rounded-xl bg-white p-4 dark:bg-slate-950" key={language.name}>
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100">{language.name} <span className="font-normal text-blue-900 dark:text-blue-400">· {language.level}</span></h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{language.detail}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-slate-900 dark:text-slate-100"><Heart className="text-blue-900 dark:text-blue-400" />Centres d’intérêt</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {interests.map((interest) => <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300" key={interest}>{interest}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="scroll-mt-32 border-t border-slate-200 bg-slate-50 px-6 py-20 dark:border-slate-800 dark:bg-slate-900/30 sm:px-8" id="references">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Recommandations professionnelles</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-slate-100">Référents</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {references.map((reference) => (
              <article className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900" key={reference.id}>
                <h3 className="font-bold text-slate-900 dark:text-slate-100">{reference.name}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{reference.title}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {reference.phones.map((phone) => <a className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800" href={phone.href} key={phone.href}><Phone size={15} />{phone.value}</a>)}
                  {reference.emails.map((email) => <a className="inline-flex min-w-0 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-blue-900 hover:bg-blue-50 dark:border-slate-700 dark:text-blue-300 dark:hover:bg-blue-950/40" href={email.href} key={email.href}><Mail className="shrink-0" size={15} /><span className="break-all">{email.value}</span></a>)}
                  {reference.linkedinUrl && <a className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-blue-900 hover:bg-blue-50 dark:border-slate-700 dark:text-blue-300 dark:hover:bg-blue-950/40" href={reference.linkedinUrl} rel="noopener noreferrer" target="_blank">LinkedIn</a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default ExperiencePage;
