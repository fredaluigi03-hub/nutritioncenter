import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote, X } from "lucide-react";
import { useTilt } from "../hooks/useTilt";
import { Reveal, RevealStagger, staggerItem } from "./Reveal";
import { reviews, videoTestimonials } from "../data/content";

function ReviewCard({ review, onExpand }: { review: (typeof reviews)[number]; onExpand: () => void }) {
  const tilt = useTilt(5);
  return (
    <motion.div
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      style={{ perspective: 800 }}
      variants={staggerItem}
      className="h-full"
    >
      <motion.button
        onClick={onExpand}
        style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformStyle: "preserve-3d" }}
        className="flex h-64 w-full flex-col rounded-3xl border border-white/10 bg-navy-panel/70 p-7 text-left"
      >
        <Quote className="text-teal/40" size={28} />
        <div className="mt-3 flex gap-0.5">
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} size={14} className="fill-teal-glow text-teal-glow" />
          ))}
        </div>
        <h3 className="mt-3 font-display text-base font-semibold text-offwhite">{review.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{review.text}</p>
        <div className="mt-3 flex items-center justify-between">
          <p className="font-mono text-xs uppercase tracking-wider text-teal-glow">{review.name}</p>
          <span className="text-xs text-muted underline decoration-dotted">Leggi tutto</span>
        </div>
      </motion.button>
    </motion.div>
  );
}

export function Testimonials() {
  const [active, setActive] = useState<(typeof reviews)[number] | null>(null);

  return (
    <section className="bg-navy-panel/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="fade-left" className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow">Dai nostri clienti</p>
          <h2 className="text-balance font-display text-3xl font-bold text-offwhite sm:text-4xl">
            Le loro parole, non le nostre
          </h2>
        </Reveal>

        <RevealStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {reviews.map((r) => (
            <ReviewCard key={r.name} review={r} onExpand={() => setActive(r)} />
          ))}
        </RevealStagger>

        <Reveal variant="fade-up" delay={0.1} className="mt-20">
          <h3 className="mb-8 text-center font-display text-xl font-semibold text-offwhite">
            Le videotestimonianze
          </h3>
          <div className="grid gap-6 md:grid-cols-3">
            {videoTestimonials.map((v) => (
              <div key={v.id} className="overflow-hidden rounded-2xl border border-white/10 bg-navy-deep">
                <div className="aspect-video">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0`}
                    title={v.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <p className="p-3 text-xs text-muted">{v.title}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-deep/85 p-6 backdrop-blur-sm"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-navy-panel p-8"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute right-5 top-5 text-muted hover:text-offwhite"
                aria-label="Chiudi"
              >
                <X size={22} />
              </button>
              <Quote className="text-teal/40" size={28} />
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: active.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-teal-glow text-teal-glow" />
                ))}
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-offwhite">{active.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{active.text}</p>
              <p className="mt-5 font-mono text-xs uppercase tracking-wider text-teal-glow">{active.name}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
