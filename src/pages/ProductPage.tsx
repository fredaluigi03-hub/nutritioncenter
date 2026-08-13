import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { ProductGrid } from "../components/ProductGrid";
import { getProductBySlug, getRelatedProducts } from "../data/products";
import { useCartStore } from "../store/cartStore";

function shapeGradient(color: string) {
  return `radial-gradient(circle at 35% 30%, ${color}55, transparent 60%), linear-gradient(160deg, #123338, #0a1f22)`;
}

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  if (!product) return <Navigate to="/shop" replace />;

  const related = getRelatedProducts(product);

  function handleAdd() {
    if (!product) return;
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <main className="pt-24 lg:pt-32">
      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-10">
        <Reveal variant="fade-up">
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-muted hover:text-teal-glow">
            <ArrowLeft size={16} /> Torna allo shop
          </Link>
        </Reveal>
      </div>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10">
        <Reveal variant="fade-left">
          <div
            className="flex aspect-square items-center justify-center rounded-3xl border border-white/10"
            style={{
              background: product.image ? `url(${product.image}) center/cover` : shapeGradient(product.color ?? "#17b8a6"),
            }}
          >
            {!product.image && (
              <span className="font-display text-4xl font-bold tracking-wider text-offwhite/20">ELITE</span>
            )}
          </div>
        </Reveal>

        <Reveal variant="fade-right">
          <p className="font-mono text-xs uppercase tracking-wider text-teal-glow">
            {product.category === "pacchetto" ? "Pacchetto" : "Prodotto"}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-offwhite">{product.name}</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted">{product.description}</p>

          {product.duration && (
            <p className="mt-3 font-mono text-xs text-muted">Durata: {product.duration}</p>
          )}

          {product.features && product.features.length > 0 && (
            <ul className="mt-6 space-y-2.5">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-offwhite/90">
                  <Check size={16} className="mt-0.5 shrink-0 text-teal-glow" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          <p className="mt-8 font-mono text-3xl font-semibold text-teal-glow">€{product.price.toFixed(2)}</p>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-full border border-white/15 px-3 py-2">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Diminuisci quantità"
                className="text-muted hover:text-gold"
              >
                <Minus size={16} />
              </button>
              <span className="w-6 text-center font-mono text-sm text-offwhite">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Aumenta quantità"
                className="text-muted hover:text-gold"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 font-sans text-sm font-semibold text-navy-deep transition-all hover:bg-gold-glow"
            >
              {added ? (
                <>
                  <Check size={18} /> Aggiunto al carrello
                </>
              ) : (
                <>
                  <ShoppingCart size={18} /> Aggiungi al carrello
                </>
              )}
            </button>
          </div>
        </Reveal>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <Reveal variant="fade-up" className="mb-8">
            <h2 className="font-display text-2xl font-bold text-offwhite">Prodotti correlati</h2>
          </Reveal>
          <ProductGrid products={related} />
        </section>
      )}
    </main>
  );
}
