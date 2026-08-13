import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealStagger, staggerItemScale } from "./Reveal";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { beforeAfter } from "../data/content";

export function Gallery() {
  return (
    <section id="risultati" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32">
      <Reveal variant="fade-right" className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow">Traguardi ottenuti</p>
        <h2 className="text-balance font-display text-3xl font-bold text-offwhite sm:text-4xl">
          Scopri i risultati raggiunti dai nostri clienti
        </h2>
        <p className="mt-4 text-muted">
          Trascina il cursore per scoprire la trasformazione: due dei percorsi che abbiamo seguito.
        </p>
      </Reveal>

      <RevealStagger className="grid gap-6 sm:grid-cols-2" stagger={0.15}>
        {beforeAfter.map((c) => (
          <motion.div key={c.id} variants={staggerItemScale}>
            <BeforeAfterSlider prima={c.angles[0].prima} dopo={c.angles[0].dopo} label={c.label} />
          </motion.div>
        ))}
      </RevealStagger>

      <Reveal variant="scale-in" delay={0.1} className="mt-10 text-center">
        <Link
          to="/risultati"
          className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 font-sans text-sm font-semibold text-navy-deep transition-all hover:bg-teal-glow hover:shadow-[0_0_32px_rgba(94,235,212,0.55)]"
        >
          Vai ai Prima e Dopo <ArrowRight size={16} />
        </Link>
      </Reveal>
    </section>
  );
}
