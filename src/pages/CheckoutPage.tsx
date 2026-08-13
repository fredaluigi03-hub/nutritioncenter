import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { useCartStore } from "../store/cartStore";
import { useAuthStore } from "../store/authStore";

export function CheckoutPage() {
  const { items, totalPrice, clear } = useCartStore();
  const { user, addOrder } = useAuthStore();
  const [confirmed, setConfirmed] = useState(false);

  const hasPhysicalProduct = items.some((i) => i.product.category === "prodotto");

  const [form, setForm] = useState({
    firstName: user?.name ?? "",
    lastName: user?.surname ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    address: "",
    notes: "",
  });

  // Keep the form in sync if the user logs in (or out) without leaving this page.
  useEffect(() => {
    setForm((f) => ({
      ...f,
      firstName: user?.name ?? "",
      lastName: user?.surname ?? "",
      email: user?.email ?? "",
      phone: user?.phone ?? "",
    }));
  }, [user]);

  if (items.length === 0 && !confirmed) return <Navigate to="/shop" replace />;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    addOrder({
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      items,
      total: totalPrice(),
    });
    setConfirmed(true);
    clear();
  }

  if (confirmed) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-6 pt-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md rounded-3xl border border-gold/30 bg-navy-panel/70 p-10 text-center"
        >
          <CheckCircle2 size={56} className="mx-auto text-gold" />
          <h1 className="mt-6 font-display text-2xl font-bold text-offwhite">Ordine confermato!</h1>
          <p className="mt-3 text-sm text-muted">
            Grazie per il tuo ordine. Riceverai una email di conferma con tutti i dettagli.
          </p>
          <Link
            to="/"
            className="mt-8 inline-block rounded-full bg-gold px-8 py-3 font-sans text-sm font-semibold text-navy-deep hover:bg-gold-glow"
          >
            Torna alla home
          </Link>
        </motion.div>
      </main>
    );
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

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1fr_1.2fr] lg:px-10">
        <Reveal variant="fade-left">
          <h2 className="font-display text-xl font-semibold text-offwhite">Riepilogo ordine</h2>
          <ul className="mt-6 space-y-4">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex items-center justify-between border-b border-white/5 pb-4 text-sm">
                <span className="text-offwhite">
                  {product.name} <span className="text-muted">× {quantity}</span>
                </span>
                <span className="font-mono text-offwhite">€{(product.price * quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="font-sans text-base text-offwhite">Totale</span>
            <span className="font-mono text-xl font-semibold text-teal-glow">€{totalPrice().toFixed(2)}</span>
          </div>
        </Reveal>

        <Reveal variant="fade-right">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                disabled={!!user}
                value={form.firstName}
                onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
                placeholder="Nome"
                className="rounded-xl border border-white/15 bg-navy-panel/60 px-4 py-3 text-sm text-offwhite placeholder:text-muted disabled:opacity-60"
              />
              <input
                required
                disabled={!!user}
                value={form.lastName}
                onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
                placeholder="Cognome"
                className="rounded-xl border border-white/15 bg-navy-panel/60 px-4 py-3 text-sm text-offwhite placeholder:text-muted disabled:opacity-60"
              />
            </div>
            <input
              required
              type="email"
              disabled={!!user}
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="Email"
              className="w-full rounded-xl border border-white/15 bg-navy-panel/60 px-4 py-3 text-sm text-offwhite placeholder:text-muted disabled:opacity-60"
            />
            <input
              required
              type="tel"
              disabled={!!user}
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              placeholder="Telefono"
              className="w-full rounded-xl border border-white/15 bg-navy-panel/60 px-4 py-3 text-sm text-offwhite placeholder:text-muted disabled:opacity-60"
            />
            {hasPhysicalProduct && (
              <input
                required
                value={form.address}
                onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                placeholder="Indirizzo di spedizione"
                className="w-full rounded-xl border border-white/15 bg-navy-panel/60 px-4 py-3 text-sm text-offwhite placeholder:text-muted"
              />
            )}
            <textarea
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
              placeholder="Note (opzionale)"
              rows={3}
              className="w-full rounded-xl border border-white/15 bg-navy-panel/60 px-4 py-3 text-sm text-offwhite placeholder:text-muted"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-gold px-6 py-3.5 font-sans text-sm font-semibold text-navy-deep transition-all hover:bg-gold-glow"
            >
              Conferma ordine
            </button>
          </form>
        </Reveal>
      </section>
    </main>
  );
}
