import AwardsBento from "../components/AwardsBento";

/** Dedicated page for professional awards and public speaking engagements. */
function AwardsPage() {
  return (
    <>
      <section className="bg-slate-50 px-6 py-16 dark:bg-slate-950 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Distinctions & interventions</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">Reconnaissance de l’innovation et du partage.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">Deux récompenses DSI Awards pour AgroClimat et une intervention internationale autour de l’IA et de l’Afrique.</p>
        </div>
      </section>
      <AwardsBento />
    </>
  );
}

export default AwardsPage;
