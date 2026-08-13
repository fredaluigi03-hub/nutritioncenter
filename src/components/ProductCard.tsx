import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ShoppingCart } from "lucide-react";
import { useState } from "react";
import type { Product } from "../types";
import { useCartStore } from "../store/cartStore";
import { staggerItemScale } from "./Reveal";

function shapeGradient(color: string) {
  return `radial-gradient(circle at 35% 30%, ${color}55, transparent 60%), linear-gradient(160deg, #123338, #0a1f22)`;
}

export function ProductCard({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  function handleAdd() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <motion.div
      variants={staggerItemScale}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-navy-panel/70 transition-all hover:-translate-y-2 hover:border-gold/40 hover:shadow-[0_16px_40px_-16px_rgba(200,164,92,0.35)]"
    >
      <Link to={`/shop/${product.slug}`}>
        <div
          className="flex h-40 items-center justify-center transition-transform duration-500 group-hover:scale-105"
          style={{
            background: product.image ? `url(${product.image}) center/cover` : shapeGradient(product.color ?? "#17b8a6"),
          }}
        >
          {!product.image && (
            <span className="font-display text-2xl font-bold tracking-wider text-offwhite/20">ELITE</span>
          )}
        </div>
      </Link>
      <div className="p-5">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
          {product.category === "pacchetto" ? "Pacchetto" : "Prodotto"}
        </p>
        <Link to={`/shop/${product.slug}`}>
          <h3 className="mt-1 font-display text-base font-semibold text-offwhite hover:text-teal-glow">{product.name}</h3>
        </Link>
        <p className="mt-1.5 line-clamp-2 text-xs text-muted">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-lg font-semibold text-teal-glow">€{product.price.toFixed(2)}</span>
          <button
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-4 py-2 font-sans text-xs font-medium text-gold transition-colors hover:bg-gold hover:text-navy-deep"
          >
            {added ? (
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
  );
}
