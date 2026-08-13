import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { brand, nav } from "../data/content";
import { SectionLink } from "./SectionLink";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-navy-deep/80 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="flex items-center gap-2">
          <img src={brand.logo} alt={brand.name} className="h-8 w-auto" />
          <span className="hidden font-display text-sm font-semibold tracking-wide text-offwhite sm:block">
            ELITE NUTRITION CENTER
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {nav.map((item) =>
            item.id === "shop" ? (
              <li key={item.id}>
                <Link to="/shop" className="font-sans text-sm text-muted transition-colors hover:text-teal-glow">
                  {item.label}
                </Link>
              </li>
            ) : (
              <li key={item.id}>
                <SectionLink id={item.id} className="font-sans text-sm text-muted transition-colors hover:text-teal-glow">
                  {item.label}
                </SectionLink>
              </li>
            )
          )}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contatti"
            className="rounded-full border border-teal/40 px-5 py-2 font-sans text-sm text-offwhite transition-colors hover:border-teal hover:bg-teal/10"
          >
            Prenota
          </a>
          <SectionLink
            id="pacchetti"
            className="rounded-full bg-teal px-5 py-2 font-sans text-sm font-medium text-navy-deep transition-all hover:bg-teal-glow hover:shadow-[0_0_24px_rgba(94,235,212,0.5)]"
          >
            Inizia ora
          </SectionLink>
        </div>

        <button
          className="text-offwhite lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Apri menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/5 bg-navy-deep/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {nav.map((item) => (
                <li key={item.id}>
                  {item.id === "shop" ? (
                    <Link to="/shop" onClick={() => setOpen(false)} className="block py-3 font-sans text-base text-offwhite">
                      {item.label}
                    </Link>
                  ) : (
                    <SectionLink id={item.id} onClick={() => setOpen(false)} className="block py-3 font-sans text-base text-offwhite">
                      {item.label}
                    </SectionLink>
                  )}
                </li>
              ))}
              <li className="flex gap-3 pt-3">
                <a
                  href="#contatti"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full border border-teal/40 px-4 py-2 text-center font-sans text-sm text-offwhite"
                >
                  Prenota
                </a>
                <SectionLink
                  id="pacchetti"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-teal px-4 py-2 text-center font-sans text-sm font-medium text-navy-deep"
                >
                  Inizia ora
                </SectionLink>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
