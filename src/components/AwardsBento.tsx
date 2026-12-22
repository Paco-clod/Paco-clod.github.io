import { Award as AwardIcon, Globe2, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { awards } from "../data/fallbackData";

/** Bento asymétrique des prix DSI Awards et de l’intervention ERSUMA-OHADA. */
function AwardsBento() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 px-6 py-24 dark:border-slate-800 dark:bg-slate-900/30 sm:px-8" id="distinctions">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-900 dark:text-blue-400">Reconnaissance & partage</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">L’impact se mesure et se partage.</h2>
        </div>
        <div className="grid auto-rows-[minmax(220px,auto)] gap-5 md:grid-cols-2 xl:grid-cols-4">
          {awards.map((award, index) => {
            const isTalk = award.id === "ersuma-ohada";
            return (
              <motion.article
                className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 ${index === 0 ? "md:row-span-2 xl:col-span-2" : index === 2 ? "xl:col-span-2" : ""}`}
                initial={{ opacity: 0, y: 16 }}
                key={award.id}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                {award.image && (
                  <img
                    alt={award.imageAlt ?? ""}
                    className={`absolute inset-0 h-full w-full ${isTalk ? "object-contain p-8" : "object-cover"} opacity-20 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-30 dark:opacity-25 dark:group-hover:opacity-35`}
                    loading="lazy"
                    src={award.image}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 to-white/45 dark:from-slate-950 dark:via-slate-950/75 dark:to-slate-950/15" />
                <div className="relative flex h-full min-h-[220px] flex-col justify-end p-7 sm:p-8">
                  <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl border border-amber-300/40 bg-amber-50 text-amber-800 dark:border-amber-300/20 dark:bg-amber-300/10 dark:text-amber-300">
                    {isTalk ? <Globe2 size={22} /> : index === 0 ? <Trophy size={22} /> : <AwardIcon size={22} />}
                  </span>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">{award.organization} · {award.year}</p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">{award.title}</h3>
                  <p className="mt-2 max-w-xl leading-7 text-slate-700 dark:text-slate-300">{award.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AwardsBento;
