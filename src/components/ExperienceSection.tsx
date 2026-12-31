import { BriefcaseBusiness, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { experiences } from "../data/fallbackData";

/** Timeline des expériences, triée du poste actuel vers les missions antérieures. */
function ExperienceSection() {
  return (
    <section className="scroll-mt-32 border-y border-slate-200 bg-slate-50 px-6 py-24 dark:border-slate-800 dark:bg-slate-900/30 sm:px-8" id="professional">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-900 dark:text-blue-400">Section 1 · Expériences professionnelles</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">Entreprises & missions</h2>
        </div>
        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-px before:bg-gradient-to-b before:from-blue-900/60 before:via-slate-300 before:to-transparent dark:before:from-blue-500/70 dark:before:via-slate-700">
          {experiences.map((experience, index) => {
            const cardStyle = experience.current
              ? "border-blue-200 bg-blue-50 dark:border-blue-500/30 dark:bg-blue-500/[0.06]"
              : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70";
            return (
              <motion.article
                className="relative pl-14"
                initial={{ opacity: 0, x: -12 }}
                key={experience.id}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
              <span className={`absolute left-2 top-6 grid h-6 w-6 place-items-center rounded-full border ${experience.current ? "border-blue-900 bg-blue-900 text-white dark:border-blue-500 dark:bg-blue-600" : "border-slate-300 bg-white text-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400"}`}>
                <BriefcaseBusiness size={12} />
              </span>
              <div className={`rounded-2xl border p-6 sm:p-7 ${cardStyle}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-blue-900 dark:text-blue-400">{experience.period}</p>
                    <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100">{experience.role}</h3>
                    <p className="mt-1 font-medium text-slate-800 dark:text-slate-300">{experience.company} <span className="text-slate-600 dark:text-slate-500">· {experience.contract}</span></p>
                  </div>
                  {experience.current && <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">Poste actuel</span>}
                </div>
                <p className="mt-4 max-w-3xl leading-7 text-slate-600 dark:text-slate-400">{experience.description}</p>
                <p className="mt-4 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-500"><MapPin size={15} />{experience.location}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {experience.stack.map((skill) => <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200" key={skill}>{skill}</span>)}
                </div>
                {experience.missions && experience.missions.length > 0 && (
                  <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-700">
                    <h4 className="text-sm font-bold uppercase tracking-wide text-slate-800 dark:text-slate-200">Missions et réalisations</h4>
                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                      {experience.missions.map((mission) => (
                        <article className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950/60" key={mission.title}>
                          <h5 className="font-semibold text-slate-900 dark:text-slate-100">{mission.title}</h5>
                          {mission.context && <p className="mt-1 text-xs font-semibold text-blue-900 dark:text-blue-400">{mission.context}</p>}
                          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{mission.description}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
