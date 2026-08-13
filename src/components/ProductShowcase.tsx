import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Move3d, ArrowRight } from "lucide-react";
import { Reveal, RevealStagger, staggerItem } from "./Reveal";
import { ProductViewer3D } from "./ProductViewer3D";
import { featuredProducts } from "../data/content";

export function ProductShowcase() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
      <Reveal variant="scale-in" className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow">Prodotti in evidenza</p>
        <h2 className="text-balance font-display text-3xl font-bold text-offwhite sm:text-4xl">
          Ruotali con il mouse
        </h2>
        <p className="mt-4 flex items-center justify-center gap-2 text-muted">
          <Move3d size={16} className="text-teal-glow" /> Trascina i prodotti per vederli a 360°
        </p>
      </Reveal>

      <RevealStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.12}>
        {featuredProducts.map((p) => (
          <motion.div
            key={p.id}
            variants={staggerItem}
            className="overflow-hidden rounded-3xl border border-white/10 bg-navy-panel/70"
          >
            <div className="border-b border-white/5 bg-gradient-to-b from-navy-deep to-navy-panel">
              <ProductViewer3D shape={p.shape} color={p.color} />
            </div>
            <div className="p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{p.category}</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-offwhite">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-xl font-semibold text-teal-glow">€{p.price.toFixed(2)}</span>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-1.5 rounded-full bg-teal/15 px-4 py-2 font-sans text-sm font-medium text-teal-glow transition-colors hover:bg-teal hover:text-navy-deep"
                >
                  Vai allo shop <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </RevealStagger>
    </section>
  );
}
