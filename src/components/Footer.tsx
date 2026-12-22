import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const navigation = [
  { to: "/", label: "Accueil" },
  { to: "/experience", label: "Mon Parcours" },
  { to: "/projets", label: "Projets" },
  { to: "/distinctions", label: "Distinctions" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
];

/** Shared corporate footer with direct contact details and links on every route. */
function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-6 py-12 dark:border-slate-800 dark:bg-slate-900/50 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_1fr_0.8fr]">
        <div>
          <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100">Pacôme Donan SODAZINDJI</p>
          <p className="mt-1 font-medium text-blue-900 dark:text-blue-400">Data & IA Engineer</p>
          <div className="mt-5 space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <a className="flex items-center gap-3 hover:text-blue-900 dark:hover:text-blue-400" href="mailto:comepaco0@gmail.com"><Mail className="text-blue-900 dark:text-blue-400" size={16} />comepaco0@gmail.com</a>
            <a className="flex items-center gap-3 hover:text-blue-900 dark:hover:text-blue-400" href="tel:+33605837368"><Phone className="text-blue-900 dark:text-blue-400" size={16} />+33 6 05 83 73 68</a>
            <p className="flex items-start gap-3"><MapPin className="mt-0.5 shrink-0 text-blue-900 dark:text-blue-400" size={16} />153 Avenue de Flandre, 75019 Paris, France</p>
          </div>
        </div>
        <nav aria-label="Navigation rapide">
          <h2 className="font-bold text-slate-900 dark:text-slate-100">Navigation rapide</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 text-sm">
            {navigation.map((item) => (
              <li key={item.to}>
                <Link className="text-slate-600 transition hover:text-blue-900 dark:text-slate-400 dark:hover:text-blue-400" to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-bold text-slate-900 dark:text-slate-100">Réseaux professionnels</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <a aria-label="LinkedIn" className="group rounded-lg border border-slate-200 bg-white p-3 text-slate-500 transition hover:border-[#0A66C2] hover:text-[#0A66C2] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400" href="https://www.linkedin.com/in/pacôme-sodazindji-55a6821b3" rel="noreferrer" target="_blank">
              <svg aria-hidden="true" className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.34H4.96V9.01h2.97v9.33ZM6.44 7.74a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm11.9 10.6h-2.97v-4.54c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.62H9.17V9.01h2.85v1.27h.04c.4-.73 1.37-1.5 2.82-1.5 3.02 0 3.58 1.99 3.58 4.58v4.98Z" /></svg>
            </a>
            <a aria-label="GitHub" className="group rounded-lg border border-slate-200 bg-white p-3 text-slate-500 transition hover:border-[#181717] hover:text-[#181717] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-white dark:hover:text-white" href="https://github.com/Paco-clod" rel="noreferrer" target="_blank">
              <svg aria-hidden="true" className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.14 3.28 1.62.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>
            </a>
            {/* Remplacez # par l’URL de votre chaîne YouTube. */}
            <a aria-label="YouTube" className="group rounded-lg border border-slate-200 bg-white p-3 text-slate-500 transition hover:border-[#FF0000] hover:text-[#FF0000] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400" href="#">
              <svg aria-hidden="true" className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.55 3.6 12 3.6 12 3.6s-7.55 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg>
            </a>
            {/* Remplacez # par l’URL de votre page Facebook. */}
            <a aria-label="Facebook" className="group rounded-lg border border-slate-200 bg-white p-3 text-slate-500 transition hover:border-[#0866FF] hover:text-[#0866FF] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400" href="#">
              <svg aria-hidden="true" className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11 10.13 11.93v-8.44H7.08v-3.49h3.05V9.4c0-3.03 1.79-4.7 4.54-4.7 1.31 0 2.69.24 2.69.24v2.98h-1.52c-1.5 0-1.97.94-1.97 1.9v2.25h3.35l-.54 3.49h-2.81V24C19.61 23.07 24 18.09 24 12.07Z" /></svg>
            </a>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-slate-200 pt-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
        © 2026 Pacôme Donan SODAZINDJI. Tous droits réservés
      </p>
    </footer>
  );
}

export default Footer;
