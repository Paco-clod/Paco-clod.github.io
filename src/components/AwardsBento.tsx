import { useEffect, useState } from "react";
import { Award as AwardIcon, Globe2, Trophy, X } from "lucide-react";
import { motion } from "framer-motion";
import { awards } from "../data/fallbackData";

interface AwardImage {
  src: string;
  alt: string;
  caption: string;
}

const galleryImages: AwardImage[] = [
  {
    src: "/assets/Remise_trohpe_DSI_Awards.jpg",
    alt: "Remise du trophée DSI Awards 2024",
    caption: "Remise du trophée — DSI Awards 2024",
  },
  {
    src: "/assets/remise_du_trophee_dsi_awards.jpeg",
    alt: "Cérémonie officielle de remise des prix",
    caption: "Cérémonie officielle — Remise des prix",
  },
  {
    src: "/assets/Photo_ensemble_DSI_Awards..jpg",
    alt: "Photo d'ensemble des lauréats DSI Awards 2024",
    caption: "Photo d'ensemble — Lauréats DSI Awards 2024",
  },
  {
    src: "/assets/photo_with_awards.jpg",
    alt: "Pacôme avec les deux trophées DSI Awards",
    caption: "Avec les deux trophées DSI Awards",
  },
];

/** Presents the three distinctions and ceremony photos with an accessible full-screen lightbox. */
function AwardsBento() {
  const [selectedImage, setSelectedImage] = useState<AwardImage | null>(null);

  useEffect(() => {
    if (!selectedImage) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedImage]);

  return (
    <>
      <section className="bg-white px-6 py-16 dark:bg-slate-950 sm:px-8 sm:py-20" id="distinctions">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {awards.map((award, index) => {
              if (!award.image) return null;
              const isTalk = award.id === "ersuma-ohada";
              const image: AwardImage = {
                src: award.image,
                alt: award.imageAlt ?? award.title,
                caption: `${award.title} — ${award.organization}`,
              };
              const organization = isTalk
                ? "ERSUMA · OHADA"
                : "DSI Awards Bénin 2024 · Club DSI & EY";

              return (
                <motion.article
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/30"
                  initial={{ opacity: 0, y: 16 }}
                  key={award.id}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <button
                    aria-label={`Agrandir l’image : ${image.caption}`}
                    className="group block aspect-[4/3] w-full overflow-hidden bg-slate-100 focus-visible:outline focus-visible:outline-4 focus-visible:outline-blue-700 dark:bg-slate-800"
                    onClick={() => setSelectedImage(image)}
                    type="button"
                  >
                    <img
                      alt={image.alt}
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${isTalk ? "bg-slate-50 object-contain p-4" : "object-cover"}`}
                      loading="lazy"
                      src={image.src}
                    />
                  </button>
                  <div className="p-6">
                    <div className="mb-3 flex items-center gap-2 text-blue-900 dark:text-blue-400">
                      {isTalk ? <Globe2 aria-hidden="true" size={18} /> : index === 0 ? <Trophy aria-hidden="true" size={18} /> : <AwardIcon aria-hidden="true" size={18} />}
                      <p className="text-xs font-bold uppercase tracking-[0.12em]">
                        {isTalk ? "Intervention internationale" : "2e Prix · 2024"}
                      </p>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{award.title}</h2>
                    <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-400">{organization}</p>
                    <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">{award.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:px-8 sm:py-20" aria-labelledby="awards-gallery-title">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl" id="awards-gallery-title">
            En images — Cérémonie &amp; Remise des prix
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((image) => (
              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" key={image.src}>
                <button
                  aria-label={`Agrandir l’image : ${image.caption}`}
                  className="group block aspect-[4/3] w-full overflow-hidden bg-slate-100 focus-visible:outline focus-visible:outline-4 focus-visible:outline-blue-700 dark:bg-slate-800"
                  onClick={() => setSelectedImage(image)}
                  type="button"
                >
                  <img
                    alt={image.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    src={image.src}
                  />
                </button>
                <figcaption className="p-4 text-sm font-medium leading-6 text-slate-700 dark:text-slate-300">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 p-4 sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedImage(null);
          }}
          role="dialog"
          aria-label={selectedImage.caption}
          aria-modal="true"
        >
          <button
            aria-label="Fermer l’image agrandie"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-slate-900 text-white transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-blue-400 sm:right-8 sm:top-8"
            onClick={() => setSelectedImage(null)}
            type="button"
          >
            <X aria-hidden="true" size={22} />
          </button>
          <figure className="flex max-h-full max-w-full flex-col items-center">
            <img
              alt={selectedImage.alt}
              className="max-h-[82vh] max-w-full rounded-lg object-contain"
              src={selectedImage.src}
            />
            <figcaption className="mt-4 text-center text-sm font-medium text-white sm:text-base">
              {selectedImage.caption}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

export default AwardsBento;
