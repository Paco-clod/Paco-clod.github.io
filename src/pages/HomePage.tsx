import { ArrowRight, Award, BriefcaseBusiness, Code2 } from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";

const pages = [
  {
    to: "/experience",
    icon: BriefcaseBusiness,
    title: "Expérience",
    description: "Parcours en IA, systèmes d’information et transformation numérique.",
  },
  {
    to: "/projets",
    icon: Code2,
    title: "Projets",
    description: "Réalisations Data & IA, produits web et projets SI.",
  },
  {
    to: "/distinctions",
    icon: Award,
    title: "Distinctions",
    description: "Prix DSI Awards et interventions professionnelles.",
  },
];

/** Home page with the executive hero, key figures and links to each section. */
function HomePage() {
  return (
    <>
      <Hero />
      <section className="border-y border-slate-200 bg-slate-50 px-6 py-12 dark:border-slate-800 dark:bg-slate-900/40 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-3">
          {[
            { value: "2×", label: "2ᵉ Prix DSI Awards 2024" },
            { value: "3+", label: "années d’expérience" },
            { value: "20+", label: "projets Data & numérique" },
          ].map((stat) => (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900" key={stat.label}>
              <p className="text-3xl font-extrabold tracking-tight text-blue-900 dark:text-blue-400">{stat.value}</p>
              <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Explorer le portfolio</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Un parcours, des réalisations, un impact.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {pages.map(({ to, icon: Icon, title, description }) => (
              <Link className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700" key={to} to={to}>
                <Icon className="text-blue-900 dark:text-blue-400" size={23} />
                <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-slate-100">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600 dark:text-slate-400">{description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-900 dark:text-blue-400">
                  Découvrir <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
