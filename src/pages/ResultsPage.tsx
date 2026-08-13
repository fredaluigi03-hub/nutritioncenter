import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Reveal, RevealStagger, staggerItemScale } from "../components/Reveal";
import { BeforeAfterSlider } from "../components/BeforeAfterSlider";
import { beforeAfter } from "../data/content";

export function ResultsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 pb-24 pt-32 lg:px-10 lg:pt-40">
      <Reveal variant="fade-up">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-teal-glow">
          <ArrowLeft size={16} /> Torna alla home
        </Link>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow">Prima e Dopo</p>
        <h1 className="mt-2 text-balance font-display text-3xl font-bold text-offwhite sm:text-4xl">
          I traguardi raggiunti dai nostri clienti
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          Trascina il cursore su ogni foto per rivelare la trasformazione, frontale, laterale e posteriore.
        </p>
      </Reveal>

      <div className="mt-16 space-y-16">
        {beforeAfter.map((c, ci) => (
          <div key={c.id}>
            <Reveal variant={ci % 2 === 0 ? "fade-left" : "fade-right"} className="mb-6">
              <h2 className="font-display text-xl font-semibold text-offwhite">{c.label}</h2>
            </Reveal>
            <RevealStagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
              {c.angles.map((a) => (
                <motion.div key={a.label} variants={staggerItemScale}>
                  <BeforeAfterSlider prima={a.prima} dopo={a.dopo} label={a.label} />
                </motion.div>
              ))}
            </RevealStagger>
          </div>
        ))}
      </div>
    </main>
  );
}
