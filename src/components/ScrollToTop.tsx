import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolla in cima ad ogni cambio pagina. Se l'URL ha un hash (es. "/#pacchetti"),
// lascia che sia Home.tsx a gestire lo scroll verso quella sezione.
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return null;
}
