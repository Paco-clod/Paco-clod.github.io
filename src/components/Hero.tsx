import { useState } from "react";
import { ArrowDown, ArrowUpRight, CheckCircle2, Download } from "lucide-react";
import { motion } from "framer-motion";

/** Présentation principale avec disponibilité, résumé professionnel et portrait. */
function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="relative isolate overflow-hidden px-6 pb-24 pt-32 sm:px-8 sm:pt-40" id="accueil">
      <div className="pointer-events-none absolute -left-48 top-24 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-300 sm:text-sm">
            <CheckCircle2 size={16} />
            Disponible : Stage M1 Avril 2027 & Alternance M2 Sept. 2027
          </p>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">Data · Intelligence artificielle · MLOps</p>
          <h1 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-slate-50 md:text-4xl lg:text-[2.6rem]">
            Étudiant en Master 1
            <br />
            <span className="block origin-left scale-x-90 whitespace-nowrap">Big Data & Intelligence Artificielle</span>
          </h1>
          <p className="mt-5 text-lg font-semibold text-slate-300">Pacôme Donan SODAZINDJI</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Je conçois des solutions Data et IA qui transforment des enjeux métier en résultats concrets. De l’AI Intake et du Smart Matching à la gouvernance des systèmes d’information, je relie ingénierie, produit et impact.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300" href="#projets">
              Explorer mes projets <ArrowDown size={17} />
            </a>
            <a className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 font-semibold text-slate-200 transition hover:border-slate-500" href="/assets/CV_Pacome_SODAZINDJI_Data_IA.pdf" download>
              Télécharger mon CV <Download size={17} />
            </a>
            <a aria-label="Contacter Pacôme par email" className="inline-flex items-center rounded-xl border border-slate-700 px-4 py-3 text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300" href="mailto:comepaco0@gmail.com">
              <ArrowUpRight size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <div className="absolute -inset-5 rounded-[2rem] bg-cyan-400/10 blur-3xl" />
          {imageFailed ? (
            <div className="relative flex aspect-[4/5] items-center justify-center rounded-[1.5rem] border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 text-7xl font-black text-cyan-300/80" role="img" aria-label="Portrait de Pacôme SODAZINDJI">
              PS
            </div>
          ) : (
            <img
              alt="Portrait professionnel de Pacôme SODAZINDJI"
              className="relative aspect-[4/5] w-full rounded-[1.5rem] border border-white/10 object-cover object-top shadow-2xl shadow-cyan-950/30"
              onError={() => setImageFailed(true)}
              src="/assets/Image_Profil_01.png"
            />
          )}
          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-4 shadow-xl backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Focus actuel</p>
            <p className="mt-1 font-bold text-slate-100">IA appliquée & MLOps</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
