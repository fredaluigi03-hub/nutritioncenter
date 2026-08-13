import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { ProductGrid } from "../components/ProductGrid";
import { products } from "../data/products";

type Filter = "tutti" | "pacchetto" | "prodotto";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "tutti", label: "Tutti" },
  { id: "pacchetto", label: "Pacchetti" },
  { id: "prodotto", label: "Prodotti" },
];

export function ShopPage() {
  const [filter, setFilter] = useState<Filter>("tutti");

  const filtered = useMemo(
    () => (filter === "tutti" ? products : products.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <main className="pt-24 lg:pt-32">
      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-10">
        <Reveal variant="fade-up">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-teal-glow">
            <ArrowLeft size={16} /> Torna alla home
          </Link>
        </Reveal>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <Reveal variant="clip-circle" className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow">Il nostro shop</p>
          <h2 className="text-balance font-display text-3xl font-bold text-offwhite sm:text-4xl">
            Visita e scopri i prodotti che abbiamo selezionato per te
          </h2>
        </Reveal>

        <div className="mb-10 flex justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-5 py-2 font-sans text-sm transition-colors ${
                filter === f.id
                  ? "bg-gold text-navy-deep"
                  : "border border-white/15 text-muted hover:border-gold/50 hover:text-gold"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ProductGrid products={filtered} />
      </section>
    </main>
  );
}
