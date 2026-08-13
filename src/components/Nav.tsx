import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Menu, ShoppingCart, X } from "lucide-react";
import { brand, nav } from "../data/content";
import { SectionLink } from "./SectionLink";
import { CartDrawer } from "./CartDrawer";
import { AuthDropdown } from "./AuthDropdown";
import { useCartStore } from "../store/cartStore";
import { useAuthStore } from "../store/authStore";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const cartCount = useCartStore((s) => s.totalItems());
  const { user, loginDemo } = useAuthStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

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
            ) : item.id === "chi-siamo" ? (
              <li key={item.id}>
                <Link to="/chi-siamo" className="font-sans text-sm text-muted transition-colors hover:text-teal-glow">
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
          <Link
            to="/prenota"
            className="rounded-full bg-gold px-5 py-2 font-sans text-sm font-semibold text-navy-deep transition-all hover:bg-gold-glow hover:shadow-[0_0_24px_rgba(200,164,92,0.5)]"
          >
            Prenota
          </Link>
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Apri carrello"
            className="relative text-offwhite hover:text-teal-glow"
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4.5 w-4.5 min-w-[18px] items-center justify-center rounded-full bg-gold px-1 font-mono text-[10px] font-semibold text-navy-deep">
                {cartCount}
              </span>
            )}
          </button>
          <AuthDropdown toastMessage={setToast} />
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Apri carrello"
            className="relative text-offwhite"
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4.5 w-4.5 min-w-[18px] items-center justify-center rounded-full bg-gold px-1 font-mono text-[10px] font-semibold text-navy-deep">
                {cartCount}
              </span>
            )}
          </button>
          <button className="text-offwhite" onClick={() => setOpen((v) => !v)} aria-label="Apri menu">
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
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
                  ) : item.id === "chi-siamo" ? (
                    <Link to="/chi-siamo" onClick={() => setOpen(false)} className="block py-3 font-sans text-base text-offwhite">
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
                <Link
                  to="/prenota"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-gold px-4 py-2 text-center font-sans text-sm font-semibold text-navy-deep"
                >
                  Prenota
                </Link>
                {user ? (
                  <Link
                    to="/account"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full border border-white/15 px-4 py-2 text-center font-sans text-sm text-offwhite"
                  >
                    Account
                  </Link>
                ) : (
                  <button
                    onClick={() => {
                      loginDemo();
                      setOpen(false);
                    }}
                    className="flex-1 rounded-full border border-white/15 px-4 py-2 text-center font-sans text-sm text-offwhite"
                  >
                    Account Demo
                  </button>
                )}
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed left-1/2 top-20 z-[80] -translate-x-1/2 rounded-full bg-navy-panel px-5 py-2.5 font-sans text-sm text-offwhite shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
