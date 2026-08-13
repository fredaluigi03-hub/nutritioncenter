import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { Reveal, RevealStagger, staggerItem } from "./Reveal";
import { gyms, gymLink, gymPhoto, coach } from "../data/content";

export function Palestre() {
  return (
    <section id="palestre" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32">
      <Reveal variant="fade-left" className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow">Palestre</p>
        <h2 className="text-balance font-display text-3xl font-bold text-offwhite sm:text-4xl">
          Le nostre palestre
        </h2>
        <p className="mt-4 text-muted">
          Vuoi affiancare al tuo piano alimentare anche l'allenamento? Scopri la palestra partner più vicina a te.
        </p>
      </Reveal>

      <RevealStagger className="grid gap-6 md:grid-cols-2" stagger={0.15}>
        {gyms.map((gym) => (
          <motion.div
            key={gym.id}
            variants={staggerItem}
            className="group overflow-hidden rounded-3xl border border-white/10 bg-navy-panel/70"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={gymPhoto}
                alt={gym.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-panel via-navy-panel/10 to-transparent" />
            </div>

            <div className="p-7">
              <h3 className="font-display text-xl font-semibold text-offwhite">{gym.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-muted">
                <MapPin size={13} /> {gym.address}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{gym.description}</p>
              <a
                href={gymLink}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal/15 px-5 py-2.5 font-sans text-sm font-medium text-teal-glow transition-colors hover:bg-teal hover:text-navy-deep"
              >
                Scopri la palestra <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        ))}
      </RevealStagger>

      <Reveal variant="fade-up" delay={0.1} className="mt-8">
        <div className="mx-auto flex max-w-xl items-center gap-4 rounded-2xl border border-white/10 bg-navy-panel/50 p-5">
          <img src={coach.photo} alt={coach.name} className="h-14 w-14 shrink-0 rounded-full border border-teal/30 object-cover" />
          <p className="text-sm text-muted">
            <span className="font-display font-semibold text-offwhite">{coach.name}</span> — {coach.role}.{" "}
            {coach.bio}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
