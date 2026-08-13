import { packages, shopCatalog } from "./content";
import type { Product } from "../types";

export const products: Product[] = [
  ...packages.map(
    (p): Product => ({
      id: p.id,
      slug: p.id,
      name: p.name,
      description: p.tagline,
      price: p.price,
      category: "pacchetto",
      image: "",
      features: p.features,
      duration: p.duration,
    })
  ),
  ...shopCatalog.map(
    (p): Product => ({
      id: p.id,
      slug: p.id,
      name: p.name,
      description: p.description,
      price: p.price,
      category: "prodotto",
      image: "",
      shape: p.shape,
      color: p.color,
      stock: 50,
    })
  ),
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
}
