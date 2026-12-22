import { useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

/** Navigation fixe et translucide, avec menu mobile, thème et accès Calendly. */
function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    { href: "#experience", label: "Expérience" },
    { href: "#projets", label: "Projets" },
    { href: "#distinctions", label: "Distinctions" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/75 text-slate-100 shadow-lg shadow-slate-950/5 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a className="text-lg font-black tracking-tight" href="#accueil" onClick={() => setMenuOpen(false)}>
          Pacôme<span className="text-cyan-400">.</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navigation principale">
          {navLinks.map((link) => (
            <a className="text-sm font-medium text-slate-300 transition hover:text-cyan-300" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            aria-label={isDark ? "Activer le thème clair" : "Activer le thème sombre"}
            className="rounded-full border border-white/10 p-2.5 text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
            onClick={onToggleTheme}
            type="button"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            className="hidden items-center gap-2 rounded-full bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 sm:inline-flex"
            href="https://calendly.com/comepaco0"
            rel="noreferrer"
            target="_blank"
          >
            Prendre RDV <ArrowUpRight size={16} />
          </a>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="rounded-full border border-white/10 p-2.5 text-slate-200 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="border-t border-white/10 bg-slate-950/95 px-6 py-4 backdrop-blur-xl md:hidden" aria-label="Navigation mobile">
          {navLinks.map((link) => (
            <a
              className="block py-3 text-sm font-medium text-slate-300 transition hover:text-cyan-300"
              href={link.href}
              key={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a className="mt-3 inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950" href="https://calendly.com/comepaco0" rel="noreferrer" target="_blank">
            Prendre RDV <ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
