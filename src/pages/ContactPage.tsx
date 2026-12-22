import ContactSection from "../components/ContactSection";

/** Contact page with the message form, direct contact details and Calendly anchor. */
function ContactPage() {
  return (
    <>
      <section className="bg-slate-50 px-6 py-16 dark:bg-slate-950 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Contact</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">Parlons de votre prochain projet.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">Pour une opportunité, une collaboration ou un échange autour de la Data et de l’IA.</p>
        </div>
      </section>
      <ContactSection />
    </>
  );
}

export default ContactPage;
