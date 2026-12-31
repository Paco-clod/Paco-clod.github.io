import { useEffect, useState } from "react";
import { HashRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import AwardsPage from "./pages/AwardsPage";
import ContactPage from "./pages/ContactPage";
import ExperiencePage from "./pages/ExperiencePage";
import HomePage from "./pages/HomePage";
import NewsPage from "./pages/NewsPage";
import ProjectsPage from "./pages/ProjectsPage";
import Footer from "./components/Footer";
import KemyAssistant from "./components/KemyAssistant";
import Navbar from "./components/Navbar";

/** Provides multi-page hash routing and shared theme/navigation for GitHub Pages. */
function PortfolioApp() {
  const [isDark, setIsDark] = useState(() => localStorage.getItem("portfolio-theme") !== "light");
  const location = useLocation();

  useEffect(() => {
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    if (location.hash) {
      window.setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className={`overflow-x-hidden ${isDark ? "dark min-h-screen bg-slate-950 text-slate-100" : "theme-light min-h-screen bg-white text-slate-900"}`}>
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((current) => !current)} />
      <main className="min-h-[calc(100vh-80px)] pt-20">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projets" element={<ProjectsPage />} />
          <Route path="/distinctions" element={<AwardsPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <KemyAssistant />
    </div>
  );
}

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-28 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">Erreur 404</p>
      <h1 className="mt-4 text-4xl font-bold">Cette page n’existe pas.</h1>
      <Link className="mt-8 inline-flex rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white" to="/">Retour à l’accueil</Link>
    </section>
  );
}

/** GitHub Pages compatible router entry point. */
function App() {
  return (
    <HashRouter>
      <PortfolioApp />
    </HashRouter>
  );
}

export default App;
