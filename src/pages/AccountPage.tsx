import { Link, Navigate } from "react-router-dom";
import { format, parseISO } from "date-fns";
import { Calendar, Package } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { useAuthStore } from "../store/authStore";

export function AccountPage() {
  const { user, bookings, orders } = useAuthStore();

  if (!user) return <Navigate to="/" replace />;

  return (
    <main className="mx-auto max-w-4xl px-6 pb-24 pt-28 lg:px-10 lg:pt-36">
      <Reveal variant="fade-up">
        <div className="rounded-2xl border border-gold/30 bg-navy-deep p-6">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold font-mono text-lg font-semibold text-navy-deep">
              {user.avatar}
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-offwhite">
                {user.name} {user.surname}
              </p>
              <p className="text-sm text-muted">{user.email}</p>
              <p className="text-sm text-muted">{user.phone}</p>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal variant="fade-up" delay={0.1} className="mt-10">
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-offwhite">
          <Calendar size={18} className="text-gold" /> Le mie prenotazioni
        </h2>
        {bookings.length === 0 ? (
          <p className="text-sm text-muted">Nessuna prenotazione ancora.</p>
        ) : (
          <ul className="space-y-3">
            {bookings.map((b) => (
              <li key={b.id} className="rounded-xl border border-gold/20 bg-navy-deep p-4 text-sm">
                <p className="text-offwhite">
                  {format(parseISO(b.date), "dd/MM/yyyy")} — {b.time}
                </p>
                <p className="mt-1 text-muted">{b.goal}</p>
              </li>
            ))}
          </ul>
        )}
      </Reveal>

      <Reveal variant="fade-up" delay={0.15} className="mt-10">
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-offwhite">
          <Package size={18} className="text-gold" /> I miei ordini
        </h2>
        {orders.length === 0 ? (
          <p className="text-sm text-muted">Nessun ordine ancora.</p>
        ) : (
          <ul className="space-y-3">
            {orders.map((o) => (
              <li key={o.id} className="rounded-xl border border-gold/20 bg-navy-deep p-4 text-sm">
                <div className="flex items-center justify-between">
                  <p className="text-offwhite">{format(new Date(o.date), "dd/MM/yyyy HH:mm")}</p>
                  <p className="font-mono text-teal-glow">€{o.total.toFixed(2)}</p>
                </div>
                <p className="mt-1 text-muted">{o.items.map((i) => `${i.product.name} × ${i.quantity}`).join(", ")}</p>
              </li>
            ))}
          </ul>
        )}
      </Reveal>

      <Link to="/" className="mt-10 inline-block text-sm text-muted hover:text-teal-glow">
        ← Torna alla home
      </Link>
    </main>
  );
}
