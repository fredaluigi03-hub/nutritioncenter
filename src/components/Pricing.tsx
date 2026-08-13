import { motion } from "framer-motion";
import { Check, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Reveal, RevealStagger, staggerItem } from "./Reveal";
import { packages } from "../data/content";
import { useCartStore } from "../store/cartStore";
import { getProductBySlug } from "../data/products";

export function Pricing() {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState<Record<string, boolean>>({});

  function handleAdd(pkgId: string) {
    const product = getProductBySlug(pkgId);
    if (!product) return;
    addItem(product);
    setAdded((prev) => ({ ...prev, [pkgId]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [pkgId]: false })), 1600);
  }

  return (
    <section id="pacchetti" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32">
      <Reveal variant="fade-right" className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow">Pacchetti</p>
        <h2 className="text-balance font-display text-3xl font-bold text-offwhite sm:text-4xl">
          Scegli il tuo piano
        </h2>
        <p className="mt-4 text-muted">Paghi una volta sola, nessun costo nascosto. Risultati o rimborso totale.</p>
      </Reveal>

      <RevealStagger className="grid gap-6 lg:grid-cols-3" stagger={0.12}>
        {packages.map((pkg) => (
          <motion.div
            key={pkg.id}
            variants={staggerItem}
            className={`relative flex flex-col rounded-3xl border p-8 ${
              pkg.featured
                ? "border-teal bg-gradient-to-b from-teal/10 to-navy-panel shadow-[0_0_50px_-15px_rgba(23,184,166,0.45)] lg:-translate-y-3"
                : "border-white/10 bg-navy-panel/70"
            }`}
          >
            {pkg.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-navy-deep">
                Più scelto
              </span>
            )}
            <h3 className="font-display text-xl font-semibold text-offwhite">{pkg.name}</h3>
            <p className="mt-2 text-sm text-muted">{pkg.tagline}</p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="font-mono text-4xl font-bold text-teal-glow">€{pkg.price}</span>
              <span className="font-mono text-sm text-muted">/ {pkg.duration}</span>
            </div>
            <ul className="mt-7 flex-1 space-y-3">
              {pkg.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-offwhite/90">
                  <Check size={16} className="mt-0.5 shrink-0 text-teal-glow" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleAdd(pkg.id)}
              className={`mt-8 inline-flex items-center justify-center gap-1.5 rounded-full px-6 py-3 text-center font-sans text-sm font-semibold transition-all ${
                pkg.featured
                  ? "bg-teal text-navy-deep hover:bg-teal-glow hover:shadow-[0_0_28px_rgba(94,235,212,0.5)]"
                  : "border border-white/15 text-offwhite hover:border-teal/60 hover:text-teal-glow"
              }`}
            >
              {added[pkg.id] ? (
                <>
                  <Check size={16} /> Aggiunto
                </>
              ) : (
                <>
                  <ShoppingCart size={16} /> Acquista {pkg.name.replace("Pacchetto ", "")}
                </>
              )}
            </button>
          </motion.div>
        ))}
      </RevealStagger>
    </section>
  );
}
