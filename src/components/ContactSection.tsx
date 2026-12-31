import { useState, type FormEvent } from "react";
import { CheckCircle2, ExternalLink, LoaderCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "../data/fallbackData";
import type { ContactPayload } from "../types/portfolio";
import WhatsAppIcon from "./WhatsAppIcon";

type SubmitState = "idle" | "submitting" | "success" | "error";
const contactEndpoint = "https://api-pacome-sodazindji-a4dsedfrfncaf3dq.belgiumcentral-01.azurewebsites.net/api/v1/contact";
const whatsappUrl = "https://wa.me/33605837368?text=Bonjour%20Pac%C3%B4me%2C%20je%20vous%20contacte%20depuis%20votre%20portfolio%20%C3%A0%20propos%20d%27une%20opportunit%C3%A9.";

/** FastAPI contact form, embedded Calendly booking, and direct contact details. */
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
    <section className="bg-white px-6 py-16 dark:bg-slate-950 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          <motion.form
            className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/30 sm:p-8"
            initial={{ opacity: 0, y: 12 }}
            onSubmit={handleSubmit}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Envoyer un message</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                Nom complet
                <input autoComplete="name" className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-600 dark:focus:border-blue-500" minLength={2} name="nom" placeholder="Votre nom" required />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                Adresse e-mail
                <input autoComplete="email" className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-600 dark:focus:border-blue-500" name="email" placeholder="nom@exemple.com" required type="email" />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              Téléphone <span className="font-normal text-slate-500">(facultatif)</span>
              <input autoComplete="tel" className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-600 dark:focus:border-blue-500" name="telephone" placeholder="+33 6 00 00 00 00" type="tel" />
            </label>
            <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              Sujet
              <input className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-600 dark:focus:border-blue-500" minLength={3} name="sujet" placeholder="Proposition de projet, recrutement…" required />
            </label>
            <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              Message
              <textarea className="min-h-36 resize-y rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-600 dark:focus:border-blue-500" minLength={10} name="message" placeholder="Décrivez votre besoin…" required />
            </label>
            <button className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-3 font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-blue-600 dark:hover:bg-blue-500" disabled={submitState === "submitting"} type="submit">
              {submitState === "submitting" ? <><LoaderCircle className="animate-spin" size={17} /> Envoi en cours…</> : <>Envoyer le message <Send size={16} /></>}
            </button>
            {submitState === "success" && <p className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-300" role="status"><CheckCircle2 size={17} />Votre message a bien été envoyé. Merci !</p>}
            {submitState === "error" && <p className="mt-4 text-sm font-medium text-rose-700 dark:text-rose-300" role="alert">L’envoi a échoué : {errorMessage} Vous pouvez aussi m’écrire directement par e-mail.</p>}
          </motion.form>

          <section className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/30 sm:p-8" id="calendly" aria-labelledby="calendly-title">
            <div className="mb-4">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-900 dark:text-blue-400">Rendez-vous</p>
              <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100" id="calendly-title">Réserver un créneau</h2>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
              <iframe
                className="h-[660px] w-full"
                loading="lazy"
                src="https://calendly.com/comepaco0?hide_gdpr_banner=1"
                title="Réserver un créneau avec Pacôme SODAZINDJI"
              />
            </div>
          </section>
        </div>

        <div className="mt-8 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2 lg:grid-cols-3 lg:items-center lg:p-6">
          <a className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-700 transition hover:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400" href={profile.email.href}>
            <Mail className="shrink-0 text-blue-900 dark:text-blue-400" size={19} />
            <span className="break-all">{profile.email.value}</span>
          </a>
          {profile.phones.map((phone) => (
            <a className="flex items-center gap-3 text-sm font-medium text-slate-700 transition hover:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400" href={phone.href} key={phone.href}>
              <Phone className="shrink-0 text-blue-900 dark:text-blue-400" size={19} />
              <span>{phone.value}</span>
            </a>
          ))}
          <p className="flex items-start gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            <MapPin className="mt-0.5 shrink-0 text-blue-900 dark:text-blue-400" size={19} />
            <span>{profile.location}</span>
          </p>
          <a className="flex items-center gap-3 text-sm font-medium text-slate-700 transition hover:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400" href={profile.linkedin.href} rel="noopener noreferrer" target="_blank">
            <ExternalLink className="shrink-0 text-blue-900 dark:text-blue-400" size={19} />
            <span>{profile.linkedin.value}</span>
          </a>
          <a className="flex items-center gap-3 text-sm font-medium text-slate-700 transition hover:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400" href={profile.github.href} rel="noopener noreferrer" target="_blank">
            <ExternalLink className="shrink-0 text-blue-900 dark:text-blue-400" size={19} />
            <span>{profile.github.value}</span>
          </a>
          <a className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1ebe57]" href={whatsappUrl} rel="noreferrer" target="_blank">
            <WhatsAppIcon size={20} />WhatsApp direct
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
