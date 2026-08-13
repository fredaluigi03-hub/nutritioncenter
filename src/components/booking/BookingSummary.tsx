import { useState } from "react";
import { format } from "date-fns";
import { CheckCircle2 } from "lucide-react";
import type { BookingFormValues } from "../../lib/bookingSchema";

export function BookingSummary({
  date,
  time,
  values,
  onConfirm,
  onBack,
}: {
  date: Date;
  time: string;
  values: BookingFormValues;
  onConfirm: () => void;
  onBack: () => void;
}) {
  const [readTips, setReadTips] = useState(false);

  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-2xl border border-gold/30 bg-navy-panel/70 p-6">
        <h3 className="mb-4 font-display text-base font-semibold text-offwhite">Riepilogo prenotazione</h3>
        <dl className="space-y-2.5 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Data e ora</dt>
            <dd className="text-offwhite">
              {format(date, "dd/MM/yyyy")} — {time}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Nome completo</dt>
            <dd className="text-offwhite">
              {values.firstName} {values.lastName}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Email</dt>
            <dd className="text-offwhite">{values.email}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Telefono</dt>
            <dd className="text-offwhite">{values.phone}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Obiettivo</dt>
            <dd className="text-offwhite">{values.goal}</dd>
          </div>
        </dl>
      </div>

      <label className="mt-5 flex items-center gap-2.5 text-sm text-muted">
        <input
          type="checkbox"
          checked={readTips}
          onChange={(e) => setReadTips(e.target.checked)}
          className="h-4 w-4 accent-gold"
        />
        Ho letto i consigli pre-visita
      </label>

      <div className="mt-6 flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 rounded-full border border-white/15 px-6 py-3.5 font-sans text-sm text-offwhite hover:border-gold/50"
        >
          Indietro
        </button>
        <button
          disabled={!readTips}
          onClick={onConfirm}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-sans text-sm font-semibold text-navy-deep transition-all hover:bg-gold-glow disabled:cursor-not-allowed disabled:opacity-40"
        >
          <CheckCircle2 size={18} /> Conferma prenotazione
        </button>
      </div>
    </div>
  );
}
