import { Suspense, lazy, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "../components/Hero";
import { Percorsi } from "../components/Percorsi";
import { Metodo } from "../components/Metodo";
import { TeamContact } from "../components/TeamContact";
import { Palestre } from "../components/Palestre";
import { Gallery } from "../components/Gallery";
import { Testimonials } from "../components/Testimonials";
import { Pricing } from "../components/Pricing";

const ProductShowcase = lazy(() =>
  import("../components/ProductShowcase").then((m) => ({ default: m.ProductShowcase }))
);

export function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.hash]);

  return (
    <main>
      <Hero />
      <Percorsi />
      <Metodo />
      <TeamContact />
      <Palestre />
      <Gallery />
      <Suspense fallback={<div className="h-[600px]" />}>
        <ProductShowcase />
      </Suspense>
      <Testimonials />
      <Pricing />
    </main>
  );
}
