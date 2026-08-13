import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ShoppingCart } from "lucide-react";
import { Reveal, RevealStagger, staggerItemScale } from "./Reveal";
import { shopCatalog } from "../data/content";

function shapeGradient(color: string) {
  return `radial-gradient(circle at 35% 30%, ${color}55, transparent 60%), linear-gradient(160deg, #123338, #0a1f22)`;
}

export function Shop() {
  const [added, setAdded] = useState<Record<string, boolean>>({});

  function addToCart(id: string) {
    setAdded((s) => ({ ...s, [id]: true }));
    setTimeout(() => setAdded((s) => ({ ...s, [id]: false })), 1600);
  }

  return (
    <section id="shop" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
      <Reveal variant="clip-circle" className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow">Il nostro shop</p>
        <h2 className="text-balance font-display text-3xl font-bold text-offwhite sm:text-4xl">
          Visita e scopri i prodotti che abbiamo selezionato per te
        </h2>
      </Reveal>

      <RevealStagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
        {shopCatalog.map((p) => (
          <motion.div
            key={p.id}
            variants={staggerItemScale}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-navy-panel/70"
          >
            <div
              className="flex h-40 items-center justify-center transition-transform duration-500 group-hover:scale-105"
              style={{ background: shapeGradient(p.color) }}
            >
              <span className="font-display text-2xl font-bold tracking-wider text-offwhite/20">ELITE</span>
            </div>
            <div className="p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{p.category}</p>
              <h3 className="mt-1 font-display text-base font-semibold text-offwhite">{p.name}</h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-muted">{p.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-mono text-lg font-semibold text-teal-glow">€{p.price.toFixed(2)}</span>
                <button
                  onClick={() => addToCart(p.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-teal/15 px-4 py-2 font-sans text-xs font-medium text-teal-glow transition-colors hover:bg-teal hover:text-navy-deep"
                >
                  {added[p.id] ? (
                    <>
                      <Check size={14} /> Aggiunto
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={14} /> Aggiungi
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </RevealStagger>
    </section>
  );
}
