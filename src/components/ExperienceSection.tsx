import { BriefcaseBusiness, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { experiences } from "../data/fallbackData";

/** Timeline des expériences, triée du poste actuel vers les missions antérieures. */
function ExperienceSection() {
  return (
    <section className="border-y border-slate-800/80 bg-slate-900/30 px-6 py-24 sm:px-8" id="experience">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">Parcours professionnel</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">Construire, déployer, faire évoluer.</h2>
        </div>
        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-slate-700 before:to-transparent">
          {experiences.map((experience, index) => (
            <motion.article
              className="relative pl-14"
              initial={{ opacity: 0, x: -12 }}
              key={experience.id}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <span className={`absolute left-2 top-6 grid h-6 w-6 place-items-center rounded-full border ${experience.current ? "border-cyan-300 bg-cyan-300 text-slate-950" : "border-slate-600 bg-slate-900 text-slate-400"}`}>
                <BriefcaseBusiness size={12} />
              </span>
              <div className={`rounded-2xl border p-6 sm:p-7 ${experience.current ? "border-cyan-400/30 bg-cyan-400/[0.06]" : "border-slate-800 bg-slate-900/70"}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-cyan-300">{experience.period}</p>
                    <h3 className="mt-2 text-xl font-bold text-slate-100">{experience.role}</h3>
                    <p className="mt-1 font-medium text-slate-300">{experience.company} <span className="text-slate-500">· {experience.contract}</span></p>
                  </div>
                  {experience.current && <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">Poste actuel</span>}
                </div>
                <p className="mt-4 max-w-3xl leading-7 text-slate-400">{experience.description}</p>
                <p className="mt-4 flex items-center gap-2 text-sm text-slate-500"><MapPin size={15} />{experience.location}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {experience.stack.map((skill) => <span className="rounded-full border border-slate-700/80 bg-slate-950/70 px-3 py-1 text-xs font-medium text-slate-300" key={skill}>{skill}</span>)}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
