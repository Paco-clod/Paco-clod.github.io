import { useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

/** Glass navigation shared by every route, with theme toggle and internal links. */
function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { to: "/", label: "Accueil", end: true },
    { to: "/experience", label: "Mon Parcours" },
    { to: "/projets", label: "Projets" },
    { to: "/distinctions", label: "Distinctions" },
    { to: "/contact", label: "Contact" },
    { to: "/news", label: "News" },
  ];
  const navText = isDark ? "text-slate-300 hover:text-blue-400" : "text-slate-700 hover:text-blue-900";
  const border = isDark ? "border-slate-800" : "border-slate-200";
  const panel = isDark ? "bg-slate-950/90 text-slate-100" : "bg-white/90 text-slate-800";
  const activeText = isDark ? "text-blue-400" : "text-blue-900";
  const linkClass = (isActive: boolean) =>
    `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-blue-50 font-semibold text-blue-900 dark:bg-blue-900/40 dark:text-blue-200"
        : `${navText} hover:bg-slate-100 dark:hover:bg-slate-800`
    }`;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl ${border} ${panel} shadow-lg shadow-slate-950/5`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link className={`text-lg font-black tracking-tight ${isDark ? "text-slate-100" : "text-slate-900"}`} to="/" onClick={() => setMenuOpen(false)}>
          SODAZINDJI<span className={activeText}>.</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {links.map((link) => (
            <NavLink
              className={({ isActive }) => linkClass(isActive)}
              end={link.end}
              key={link.to}
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            aria-label={isDark ? "Activer le thème clair" : "Activer le thème sombre"}
            className={`rounded-full border p-2.5 transition ${border} ${navText}`}
            onClick={onToggleTheme}
            type="button"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link
            className={`hidden items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition sm:inline-flex ${isDark ? "bg-blue-600 text-white hover:bg-blue-500" : "bg-blue-900 text-white hover:bg-blue-800"}`}
            to="/contact#calendly"
          >
            Prendre RDV <ArrowUpRight size={16} />
          </Link>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className={`rounded-full border p-2.5 md:hidden ${border} ${navText}`}
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className={`border-t px-6 py-4 backdrop-blur-xl md:hidden ${border} ${panel}`} aria-label="Navigation mobile">
          {links.map((link) => (
            <NavLink
              className={({ isActive }) => `block ${linkClass(isActive)}`}
              end={link.end}
              key={link.to}
              onClick={() => setMenuOpen(false)}
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            className={`mt-3 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-white ${isDark ? "bg-blue-600" : "bg-blue-900"}`}
            onClick={() => setMenuOpen(false)}
            to="/contact#calendly"
          >
            Prendre RDV <ArrowUpRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
