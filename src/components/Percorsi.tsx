import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";
import { PathCard } from "./PathCard";
import { paths } from "../data/content";

export function Percorsi() {
  return (
    <section id="percorsi" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32">
      <Reveal variant="clip-curtain" className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow">Percorsi</p>
        <h2 className="text-balance font-display text-3xl font-bold text-offwhite sm:text-4xl">
          Scegli il tuo percorso
        </h2>
        <p className="mt-4 text-muted">
          Due strade, un unico metodo: nutrizione su misura costruita intorno al tuo obiettivo.
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {paths.map((path, i) => (
          <PathCard key={path.id} path={path} index={i} />
        ))}
      </div>

      <Reveal variant="fade-up" delay={0.1} className="mt-10 text-center">
        <Link
          to="/prenota"
          className="inline-block rounded-full bg-teal px-7 py-3.5 font-sans text-sm font-semibold text-navy-deep transition-all hover:bg-teal-glow hover:shadow-[0_0_32px_rgba(94,235,212,0.55)]"
        >
          Prenota una consulenza gratuita
        </Link>
        <p className="mt-3 text-xs text-muted">*Dati indicativi, non garanzia di risultato individuale.</p>
      </Reveal>
    </section>
  );
}
