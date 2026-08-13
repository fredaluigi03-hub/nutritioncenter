import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "./cartStore";
import type { Product } from "../types";

const productA: Product = {
  id: "a", slug: "a", name: "Prodotto A", description: "", price: 10, category: "prodotto", image: "",
};
const productB: Product = {
  id: "b", slug: "b", name: "Prodotto B", description: "", price: 25, category: "prodotto", image: "",
};

beforeEach(() => {
  localStorage.clear();
  useCartStore.setState({ items: [] });
});

describe("cartStore", () => {
  it("adds a new item", () => {
    useCartStore.getState().addItem(productA);
    expect(useCartStore.getState().items).toEqual([{ product: productA, quantity: 1 }]);
  });

  it("merges quantity when adding the same product twice", () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productA, 2);
    expect(useCartStore.getState().items).toEqual([{ product: productA, quantity: 3 }]);
  });

  it("removes an item", () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().removeItem("a");
    expect(useCartStore.getState().items).toEqual([]);
  });

  it("setQuantity to 0 removes the item", () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().setQuantity("a", 0);
    expect(useCartStore.getState().items).toEqual([]);
  });

  it("computes totalItems and totalPrice", () => {
    useCartStore.getState().addItem(productA, 2); // 2 x 10 = 20
    useCartStore.getState().addItem(productB, 1); // 1 x 25 = 25
    expect(useCartStore.getState().totalItems()).toBe(3);
    expect(useCartStore.getState().totalPrice()).toBe(45);
  });

  it("clear empties the cart", () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().clear();
    expect(useCartStore.getState().items).toEqual([]);
  });
});
