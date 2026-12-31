import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bot, MessageCircle, Send, X } from "lucide-react";
import { Link } from "react-router-dom";
import { getKemyAnswer, type KemyMessage } from "../data/kemy";

const welcomeMessage: KemyMessage = {
  id: 1,
  role: "assistant",
  content: "Bonjour, je suis Kemy. Posez-moi une question sur le parcours ou les projets de Pacôme.",
};

const suggestions = [
  { label: "Son parcours", question: "Quel est son parcours ?" },
  { label: "Ses projets", question: "Quels sont ses projets ?" },
  { label: "Le contacter", question: "Comment le contacter ?" },
];

function KemyAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<KemyMessage[]>([welcomeMessage]);
  const nextMessageId = useRef(2);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isOpen]);

  function submitQuestion(value = question) {
    const trimmedQuestion = value.trim();
    if (!trimmedQuestion) return;

    const answer = getKemyAnswer(trimmedQuestion);
    setMessages((current) => [
      ...current,
      { id: nextMessageId.current++, role: "user", content: trimmedQuestion },
      { id: nextMessageId.current++, role: "assistant", content: answer.content, links: answer.links },
    ]);
    setQuestion("");
  }

  return (
    <aside className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6" aria-label="Assistant Kemy">
      {isOpen && (
        <section
          aria-labelledby="kemy-title"
          className="mb-1 flex max-h-[calc(100dvh-6rem)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/20 dark:border-slate-700 dark:bg-slate-900"
          id="kemy-panel"
          role="dialog"
        >
          <header className="flex shrink-0 items-center gap-3 bg-blue-900 px-4 py-3 text-white dark:bg-slate-950">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15" aria-hidden="true">
              <Bot size={21} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-bold" id="kemy-title">Kemy</h2>
              <p className="text-xs text-blue-100">Assistant du portfolio</p>
            </div>
            <button
              aria-label="Fermer Kemy"
              className="rounded-lg p-2 text-blue-100 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              onClick={() => setIsOpen(false)}
              type="button"
            >
              <X size={19} />
            </button>
          </header>

          <div aria-live="polite" className="min-h-24 flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4 dark:bg-slate-950/70">
            {messages.map((message) => (
              <div
                className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${message.role === "user" ? "ml-auto rounded-br-md bg-blue-900 text-white dark:bg-blue-700" : "mr-auto rounded-bl-md bg-white text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200"}`}
                key={message.id}
              >
                <p className="whitespace-pre-wrap break-words">{message.content}</p>
                {message.role === "assistant" && message.links && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {message.links.map((link) => (
                      link.internal ? (
                        <Link
                          className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 underline decoration-blue-300 underline-offset-2 hover:text-blue-700 dark:text-blue-300 dark:decoration-blue-700 dark:hover:text-blue-200"
                          key={link.href}
                          onClick={() => setIsOpen(false)}
                          to={link.href}
                        >
                          {link.label} <ArrowUpRight size={13} />
                        </Link>
                      ) : (
                        <a
                          className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 underline decoration-blue-300 underline-offset-2 hover:text-blue-700 dark:text-blue-300 dark:decoration-blue-700 dark:hover:text-blue-200"
                          download={link.download || undefined}
                          href={link.href}
                          key={link.href}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                        >
                          {link.label} <ArrowUpRight size={13} />
                        </a>
                      )
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex shrink-0 flex-wrap gap-2 border-t border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900">
            {suggestions.map(({ label, question: suggestedQuestion }) => (
              <button
                className="rounded-full border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-900 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:text-blue-300"
                key={label}
                onClick={() => submitQuestion(suggestedQuestion)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>

          <form
            className="flex shrink-0 items-center gap-2 border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
            onSubmit={(event) => {
              event.preventDefault();
              submitQuestion();
            }}
          >
            <label className="sr-only" htmlFor="kemy-question">Votre question</label>
            <input
              autoComplete="off"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400"
              id="kemy-question"
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Posez votre question…"
              value={question}
            />
            <button
              aria-label="Envoyer la question"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-900 text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-blue-700 dark:hover:bg-blue-600"
              disabled={!question.trim()}
              type="submit"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}

      <button
        aria-controls="kemy-panel"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Fermer Kemy" : "Ouvrir Kemy"}
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-blue-900 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/25 transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600 dark:focus-visible:outline-blue-400"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        {isOpen ? <X size={19} /> : <MessageCircle size={19} />}
        <span>Kemy</span>
      </button>
    </aside>
  );
}

export default KemyAssistant;