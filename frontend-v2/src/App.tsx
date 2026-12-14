import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Code2, Database, Sparkles } from "lucide-react";

const focusAreas = [
  {
    icon: Database,
    title: "Data & IA",
    description: "Transformer les données en outils de décision concrets.",
  },
  {
    icon: Code2,
    title: "Ingénierie logicielle",
    description: "Concevoir des produits numériques utiles, maintenables et évolutifs.",
  },
  {
    icon: BriefcaseBusiness,
    title: "MLOps",
    description: "Industrialiser les solutions IA de l'expérimentation à la production.",
  },
];

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a className="text-lg font-black tracking-tight" href="#accueil" aria-label="Pacôme SODAZINDJI, accueil">
          PS<span className="text-cyan-400">.</span>
        </a>
        <nav className="flex items-center gap-6 text-sm text-slate-300" aria-label="Navigation principale">
          <a className="transition hover:text-cyan-300" href="#expertise">Expertise</a>
          <a className="transition hover:text-cyan-300" href="#contact">Contact</a>
        </nav>
      </header>

      <section id="accueil" className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-20 md:grid-cols-[1.2fr_0.8fr] md:items-center md:pt-28">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
            <Sparkles size={16} aria-hidden="true" />
            Portfolio · ESIEE-IT · France
          </p>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Data, IA<span className="text-cyan-400"> &</span>
            <br />produits utiles.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Pacôme Donan SODAZINDJI — ingénieur IA & MLOps, spécialisé dans la conception
            de solutions numériques qui répondent aux besoins réels.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300" href="#expertise">
              Découvrir mon expertise <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 font-bold transition hover:border-cyan-300 hover:text-cyan-200" href="mailto:comepaco0@gmail.com">
              Me contacter <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-sm"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="absolute -inset-4 rounded-3xl bg-cyan-400/10 blur-2xl" aria-hidden="true" />
          <img
            className="relative aspect-[3/4] w-full rounded-2xl border border-slate-700 object-cover object-top shadow-2xl"
            src="/Image_Profil_01.png"
            alt="Portrait de Pacôme SODAZINDJI"
          />
        </motion.div>
      </section>

      <section id="expertise" className="border-y border-slate-800 bg-slate-900/50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">Domaines d'intervention</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Du besoin métier à la solution.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {focusAreas.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                className="rounded-2xl border border-slate-800 bg-slate-950 p-6"
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Icon className="text-cyan-300" size={26} aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-slate-400">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-10 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Pacôme SODAZINDJI · React · TypeScript · Tailwind CSS</p>
        <a className="font-semibold text-cyan-300 hover:text-cyan-200" href="mailto:comepaco0@gmail.com">comepaco0@gmail.com</a>
      </footer>
    </main>
  );
}

export default App;
