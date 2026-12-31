import { useState } from "react";
import { CheckCircle2, Download, Mail } from "lucide-react";
import { motion } from "framer-motion";
import WhatsAppIcon from "./WhatsAppIcon";

/** Présentation principale avec disponibilité, résumé professionnel et portrait. */
function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="relative isolate overflow-hidden bg-white px-6 pb-24 pt-16 dark:bg-slate-950 sm:px-8 sm:pt-20" id="accueil">
      <div className="pointer-events-none absolute -left-48 top-24 -z-10 h-96 w-96 rounded-full bg-blue-900/[0.06] blur-3xl dark:bg-blue-600/10" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 overflow-x-clip px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <motion.div className="min-w-0 w-full" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="mb-7 inline-flex max-w-full items-center gap-2 whitespace-normal rounded-full border border-emerald-700/20 bg-emerald-50 px-4 py-2 text-left text-xs font-semibold text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300 sm:text-center sm:text-sm">
            <CheckCircle2 size={16} />
            Disponible : Stage M1 Avril 2027 & Alternance M2 Sept. 2027
          </p>
          <p className="mb-4 max-w-full break-words text-sm font-bold uppercase tracking-[0.2em] text-blue-900 dark:text-blue-400">Data · Intelligence artificielle · MLOps</p>
          <h1 className="max-w-full break-words text-2xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl md:text-4xl lg:text-[2.6rem]">
            Étudiant en Master 1
            <br />
            <span className="block">Big Data &amp; Intelligence Artificielle</span>
          </h1>
          <p className="mt-5 text-lg font-semibold text-slate-800 dark:text-slate-200">Pacôme Donan SODAZINDJI</p>
          <p className="mt-5 max-w-full break-words text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
            Je conçois des pipelines Data, des architectures d’IA générative et des systèmes MLOps pensés pour la production. De l’ingénierie des données à la gouvernance des SI, je transforme des problèmes complexes en solutions fiables, mesurables et prêtes à passer à l’échelle.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row sm:flex-nowrap items-stretch sm:items-center gap-2.5 lg:gap-3 w-full">
            <a className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 lg:px-5 py-2.5 text-sm whitespace-nowrap font-bold text-white transition hover:bg-[#1ebe57] sm:w-auto" href="https://wa.me/33605837368?text=Bonjour%20Pac%C3%B4me%2C%20je%20vous%20contacte%20depuis%20votre%20portfolio%20concernant%20une%20opportunit%C3%A9%20(projet%2C%20stage%20ou%20alternance)." rel="noreferrer" target="_blank">
              <WhatsAppIcon size={19} /> Contacter sur WhatsApp
            </a>
            <a className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 lg:px-5 py-2.5 text-sm whitespace-nowrap font-bold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 sm:w-auto" href="/assets/CV_Pacome_Donan_SODAZINDJI_Stage&Alternance.pdf" download>
              Télécharger mon CV <Download size={17} />
            </a>
            <a className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 lg:px-5 py-2.5 text-sm whitespace-nowrap font-semibold text-slate-800 transition hover:border-blue-700 hover:text-blue-900 dark:border-slate-700 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-400 sm:w-auto" href="https://mail.google.com/mail/?view=cm&to=comepaco0@gmail.com&su=Proposition%20de%20stage%2C%20alternance%20ou%20projet&body=Bonjour%20Pac%C3%B4me%2C%0A%0AJe%20vous%20contacte%20depuis%20votre%20portfolio.">
              <Mail size={17} /> Envoyer un e-mail
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <div className="absolute -inset-5 rounded-[2rem] bg-blue-900/[0.08] blur-3xl dark:bg-blue-600/10" />
          {imageFailed ? (
            <div className="relative flex aspect-[4/5] items-center justify-center rounded-[1.5rem] border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200 text-7xl font-black text-blue-900 dark:border-slate-700 dark:from-slate-800 dark:to-slate-900 dark:text-blue-400" role="img" aria-label="Portrait de Pacôme SODAZINDJI">
              PS
            </div>
          ) : (
            <img
              alt="Portrait professionnel de Pacôme SODAZINDJI"
              className="relative aspect-[4/5] w-full rounded-[1.5rem] border border-slate-200 bg-white object-contain shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-blue-950/30"
              onError={() => setImageFailed(true)}
              src="/assets/Image_Profil_01.png"
            />
          )}
          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-slate-200 bg-white/95 px-5 py-4 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Focus actuel</p>
            <p className="mt-1 font-bold text-slate-900 dark:text-slate-100">IA appliquée & MLOps</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
