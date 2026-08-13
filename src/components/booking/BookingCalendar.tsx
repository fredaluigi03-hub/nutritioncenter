import { useState } from "react";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { it } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { isPastDay, isSunday } from "../../lib/booking";

export function BookingCalendar({
  selected,
  onSelect,
}: {
  selected: Date | null;
  onSelect: (date: Date) => void;
}) {
  const [month, setMonth] = useState(() => startOfMonth(selected ?? new Date()));

  const gridStart = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
  const gridEnd = endOfWeek(endOfMonth(month), { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd });
  const weekdayLabels = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <button
          onClick={() => setMonth((m) => subMonths(m, 1))}
          aria-label="Mese precedente"
          className="text-gold hover:text-gold-glow"
        >
          <ChevronLeft size={20} />
        </button>
        <p className="font-display text-base font-semibold capitalize text-offwhite">
          {format(month, "MMMM yyyy", { locale: it })}
        </p>
        <button
          onClick={() => setMonth((m) => addMonths(m, 1))}
          aria-label="Mese successivo"
          className="text-gold hover:text-gold-glow"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1.5 text-center">
        {weekdayLabels.map((w) => (
          <span key={w} className="py-1 font-mono text-[10px] uppercase tracking-wide text-muted">
            {w}
          </span>
        ))}
        {days.map((day) => {
          const outOfMonth = !isSameMonth(day, month);
          const disabled = isSunday(day) || isPastDay(day);
          const isSelected = selected && isSameDay(day, selected);

          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(day)}
              className={`relative rounded-full py-2.5 font-sans text-sm transition-colors ${
                outOfMonth ? "text-white/20" : ""
              } ${
                disabled
                  ? "cursor-not-allowed text-white/15"
                  : isSelected
                    ? "bg-gold text-navy-deep"
                    : "text-offwhite hover:border hover:border-gold hover:bg-gold/15"
              }`}
            >
              {format(day, "d")}
              {isToday(day) && !isSelected && (
                <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
