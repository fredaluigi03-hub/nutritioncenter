import { RevealStagger } from "./Reveal";
import { ProductCard } from "./ProductCard";
import type { Product } from "../types";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <p className="py-16 text-center text-sm text-muted">Nessun prodotto in questa categoria.</p>;
  }

  return (
    <RevealStagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </RevealStagger>
  );
}
