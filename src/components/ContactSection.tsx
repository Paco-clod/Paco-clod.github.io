import { useState, type FormEvent } from "react";
import { CheckCircle2, LoaderCircle, Mail, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";
import type { ContactPayload } from "../types/portfolio";

type SubmitState = "idle" | "submitting" | "success" | "error";
const contactEndpoint = "https://api-pacome-sodazindji-a4dsedfrfncaf3dq.belgiumcentral-01.azurewebsites.net/api/v1/contact";

/** Coordonnées et formulaire de contact branché à l’API FastAPI. */
function ContactSection() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitState("submitting");
    setErrorMessage("");
    const formData = new FormData(form);
    const payload: ContactPayload = {
      nom: String(formData.get("nom") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      telephone: String(formData.get("telephone") ?? "").trim() || "Non renseigné",
      sujet: String(formData.get("sujet") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Le serveur a répondu avec le statut ${response.status}.`);
      setSubmitState("success");
      form.reset();
    } catch (error: unknown) {
      console.error("L’envoi du formulaire de contact a échoué.", error);
      setErrorMessage(error instanceof Error ? error.message : "Une erreur inattendue est survenue.");
      setSubmitState("error");
    }
  }

  return (
    <section className="px-6 py-24 sm:px-8" id="contact">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">Échangeons</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">Un projet ou une opportunité ?</h2>
          <p className="mt-5 max-w-lg leading-7 text-slate-400">Parlons de vos enjeux Data, IA ou systèmes d’information. Je vous répondrai dans les meilleurs délais.</p>
          <div className="mt-8 space-y-4 text-sm text-slate-300">
            <a className="flex items-center gap-3 transition hover:text-cyan-300" href="mailto:comepaco0@gmail.com"><Mail className="text-cyan-300" size={18} />comepaco0@gmail.com</a>
            <p className="flex items-center gap-3"><MapPin className="text-cyan-300" size={18} />Île-de-France · France</p>
          </div>
          <a className="mt-8 inline-flex rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300" href="https://calendly.com/comepaco0" rel="noreferrer" target="_blank">
            Réserver un créneau Calendly
          </a>
        </div>

        <motion.form
          className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30 sm:p-8"
          initial={{ opacity: 0, y: 12 }}
          onSubmit={handleSubmit}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-slate-300">
              Nom complet
              <input autoComplete="name" className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-400" minLength={2} name="nom" placeholder="Votre nom" required />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-300">
              Adresse e-mail
              <input autoComplete="email" className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-400" name="email" placeholder="nom@exemple.com" required type="email" />
            </label>
          </div>
          <label className="mt-5 grid gap-2 text-sm font-medium text-slate-300">
            Téléphone <span className="font-normal text-slate-500">(facultatif)</span>
            <input autoComplete="tel" className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-400" name="telephone" placeholder="+33 6 00 00 00 00" type="tel" />
          </label>
          <label className="mt-5 grid gap-2 text-sm font-medium text-slate-300">
            Sujet
            <input className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-400" minLength={3} name="sujet" placeholder="Proposition de projet, recrutement…" required />
          </label>
          <label className="mt-5 grid gap-2 text-sm font-medium text-slate-300">
            Message
            <textarea className="min-h-36 resize-y rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-400" minLength={10} name="message" placeholder="Décrivez votre besoin…" required />
          </label>
          <button className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60" disabled={submitState === "submitting"} type="submit">
            {submitState === "submitting" ? <><LoaderCircle className="animate-spin" size={17} /> Envoi en cours…</> : <>Envoyer le message <Send size={16} /></>}
          </button>
          {submitState === "success" && <p className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-300" role="status"><CheckCircle2 size={17} />Votre message a bien été envoyé. Merci !</p>}
          {submitState === "error" && <p className="mt-4 text-sm font-medium text-rose-300" role="alert">L’envoi a échoué : {errorMessage} Vous pouvez aussi m’écrire directement par e-mail.</p>}
        </motion.form>
      </div>
    </section>
  );
}

export default ContactSection;
