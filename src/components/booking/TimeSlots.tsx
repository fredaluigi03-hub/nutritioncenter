import { format } from "date-fns";
import { AFTERNOON_SLOTS, MORNING_SLOTS, getAvailableSlots } from "../../lib/booking";

function SlotGrid({
  slots,
  available,
  selected,
  onSelect,
}: {
  slots: string[];
  available: string[];
  selected: string | null;
  onSelect: (time: string) => void;
}) {
  const visible = slots.filter((s) => available.includes(s));
  if (visible.length === 0) return null;

  return (
    <div className="grid grid-cols-4 gap-2 sm:grid-cols-4">
      {visible.map((time) => (
        <button
          key={time}
          type="button"
          onClick={() => onSelect(time)}
          className={`rounded-xl border px-3 py-2.5 font-mono text-sm transition-all ${
            selected === time
              ? "border-gold bg-gold text-navy-deep"
              : "border-gold/30 bg-navy-panel/60 text-offwhite hover:border-gold"
          }`}
        >
          {time}
        </button>
      ))}
    </div>
  );
}

export function TimeSlots({
  date,
  selected,
  onSelect,
}: {
  date: Date;
  selected: string | null;
  onSelect: (time: string) => void;
}) {
  const available = getAvailableSlots(date);

  return (
    <div>
      <h3 className="mb-5 font-display text-base font-semibold text-offwhite">
        Orari disponibili per {format(date, "dd/MM/yyyy")}
      </h3>
      {available.length === 0 ? (
        <p className="text-sm text-muted">Nessuno slot disponibile per questa data.</p>
      ) : (
        <div className="space-y-6">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-wide text-muted">Mattina</p>
            <SlotGrid slots={MORNING_SLOTS} available={available} selected={selected} onSelect={onSelect} />
          </div>
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-wide text-muted">Pomeriggio</p>
            <SlotGrid slots={AFTERNOON_SLOTS} available={available} selected={selected} onSelect={onSelect} />
          </div>
        </div>
      )}
    </div>
  );
}
