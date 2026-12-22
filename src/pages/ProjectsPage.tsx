import ProjectsSection from "../components/ProjectsSection";

/** Dedicated filterable project catalogue page. */
function ProjectsPage() {
  return (
    <>
      <section className="bg-slate-50 px-6 py-16 dark:bg-slate-950 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Catalogue des réalisations</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">Des produits et solutions à impact.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">Projets phares et dépôts publics, classés par domaine d’intervention.</p>
        </div>
      </section>
      <ProjectsSection />
    </>
  );
}

export default ProjectsPage;
