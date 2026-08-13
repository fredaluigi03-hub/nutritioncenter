import { describe, it, expect } from "vitest";
import { products, getProductBySlug, getRelatedProducts } from "./products";

describe("products", () => {
  it("has unique slugs", () => {
    const slugs = products.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("includes both categories", () => {
    expect(products.some((p) => p.category === "pacchetto")).toBe(true);
    expect(products.some((p) => p.category === "prodotto")).toBe(true);
  });

  it("getProductBySlug finds an existing package by id", () => {
    expect(getProductBySlug("bronze")?.category).toBe("pacchetto");
  });

  it("getProductBySlug returns undefined for unknown slug", () => {
    expect(getProductBySlug("does-not-exist")).toBeUndefined();
  });

  it("getRelatedProducts excludes the product itself and matches category", () => {
    const base = getProductBySlug("bronze")!;
    const related = getRelatedProducts(base, 2);
    expect(related.length).toBeLessThanOrEqual(2);
    expect(related.every((p) => p.category === "pacchetto" && p.id !== base.id)).toBe(true);
  });
});
