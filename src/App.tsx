import { useState } from "react";
import AwardsBento from "./components/AwardsBento";
import ContactSection from "./components/ContactSection";
import ExperienceSection from "./components/ExperienceSection";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProjectsSection from "./components/ProjectsSection";

/** Assemble les sections du portfolio et porte l'état du thème global. */
function App() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div className={isDark ? "dark min-h-screen bg-slate-950 text-slate-100" : "theme-light min-h-screen bg-slate-50 text-slate-900"}>
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((current) => !current)} />
      <main>
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <AwardsBento />
        <ContactSection />
      </main>
      <footer className="border-t border-slate-800/70 px-6 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Pacôme SODAZINDJI · Data, IA & systèmes d’information
      </footer>
    </div>
  );
}

export default App;
