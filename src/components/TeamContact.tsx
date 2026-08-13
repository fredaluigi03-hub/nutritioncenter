import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import { Reveal, RevealStagger, staggerItem } from "./Reveal";
import { nutritionist, coach, contact } from "../data/content";

const members = [
  { name: nutritionist.name, role: nutritionist.role, photo: nutritionist.photo, bio: nutritionist.bio },
  { name: coach.name, role: coach.role, photo: coach.photo, bio: coach.bioFull },
];

export function TeamContact() {
  return (
    <section id="chi-siamo" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-10 lg:py-28">
      <Reveal variant="fade-left" className="mx-auto mb-12 max-w-2xl text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow">Chi siamo</p>
        <h2 className="text-balance font-display text-3xl font-bold text-offwhite sm:text-4xl">
          Le persone dietro ELITE
        </h2>
        <p className="mt-4 text-muted">Il team che ti segue passo dopo passo, tra piano alimentare e allenamento.</p>
      </Reveal>

      <RevealStagger className="grid gap-8 sm:grid-cols-2" stagger={0.15}>
        {members.map((m) => (
          <motion.div
            key={m.name}
            variants={staggerItem}
            className="overflow-hidden rounded-3xl border border-white/10 bg-navy-panel/70"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={m.photo} alt={m.name} className="h-full w-full object-cover" loading="lazy" />
              {/* overlay navy-teal sul bordo inferiore, coerente col resto del sito */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-panel via-navy-panel/10 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-tr from-teal/15 via-transparent to-transparent" />
            </div>
            <div className="p-7">
              <h3 className="font-display text-xl font-semibold text-offwhite">{m.name}</h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-teal-glow">{m.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{m.bio}</p>
            </div>
          </motion.div>
        ))}
      </RevealStagger>

      <Reveal variant="scale-in" delay={0.1} className="mt-10">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-2xl border border-teal/30 bg-teal/5 p-6 text-center sm:flex-row sm:text-left">
          <p className="flex-1 text-sm text-muted">
            Hai domande o vuoi prenotare una consulenza? Scrivici o chiamaci direttamente.
          </p>
          <div className="flex shrink-0 gap-3">
            <a
              href={contact.phoneHref}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-teal/15 text-teal-glow transition-colors hover:bg-teal hover:text-navy-deep"
              aria-label="Chiama"
            >
              <Phone size={18} />
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-teal/15 text-teal-glow transition-colors hover:bg-teal hover:text-navy-deep"
              aria-label="Scrivi una email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
