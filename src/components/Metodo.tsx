import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Reveal, RevealStagger, staggerItem } from "./Reveal";
import { method } from "../data/content";

function StepCard({ step, index }: { step: (typeof method.steps)[number]; index: number }) {
  return (
    <motion.div variants={staggerItem} style={{ perspective: 900 }} className="relative">
      <div
        className="elite-ambient-card relative h-full rounded-3xl border border-white/10 bg-navy-panel/70 p-6"
        style={{ transformStyle: "preserve-3d", animationDelay: `${index * 0.6}s` }}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-teal/40 bg-navy-deep font-mono text-base font-semibold text-teal-glow shadow-[0_0_20px_rgba(23,184,166,0.25)]">
          {String(index + 1).padStart(2, "0")}
        </div>
        <h3 className="mt-4 font-display text-base font-semibold text-offwhite">{step.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.detail}</p>
      </div>
    </motion.div>
  );
}

export function Metodo() {
  return (
    <section id="metodo" className="relative scroll-mt-24 bg-navy-panel/40 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal variant="fade-right" className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow">{method.eyebrow}</p>
          <h2 className="text-balance font-display text-3xl font-bold text-offwhite sm:text-4xl">
            {method.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">{method.description}</p>
        </Reveal>

        <div className="relative">
          {/* linea di collegamento orizzontale, solo desktop */}
          <div className="pointer-events-none absolute inset-x-6 top-6 hidden h-px bg-gradient-to-r from-transparent via-teal/40 to-transparent lg:block" />

          <RevealStagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.12}>
            {method.steps.map((step, i) => (
              <StepCard key={step.title} step={step} index={i} />
            ))}
          </RevealStagger>
        </div>

        <Reveal variant="scale-in" delay={0.1} className="mt-10">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-2xl border border-teal/30 bg-teal/5 p-6 text-center sm:flex-row sm:text-left">
            <ShieldCheck className="shrink-0 text-teal-glow" size={30} strokeWidth={1.5} />
            <p className="font-display text-base font-semibold text-offwhite">{method.guarantee}</p>
            <a
              href="#pacchetti"
              className="ml-auto shrink-0 rounded-full bg-teal px-5 py-2.5 font-sans text-sm font-semibold text-navy-deep transition-all hover:bg-teal-glow hover:shadow-[0_0_28px_rgba(94,235,212,0.5)]"
            >
              Inizia ora
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
