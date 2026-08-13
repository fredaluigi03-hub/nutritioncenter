export const MORNING_SLOTS = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30"];
export const AFTERNOON_SLOTS = ["15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30"];
export const ALL_SLOTS = [...MORNING_SLOTS, ...AFTERNOON_SLOTS];

export function isSunday(date: Date): boolean {
  return date.getDay() === 0;
}

export function isPastDay(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d < today;
}

// hash stringa -> intero a 32 bit, per generare una selezione di slot occupati
// deterministica per ogni data (stessa data = stessi slot occupati ad ogni render).
function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return h >>> 0;
}

// mulberry32: PRNG seedato, deterministico, sufficiente per un mock demo (non crittografico)
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Convert date to yyyy-MM-dd using local time (consistent with isSunday/isPastDay).
// Avoids timezone drift when matching against getDay() / local date logic.
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** ~30% degli slot del giorno risultano occupati, in modo deterministico per dateKey (formato yyyy-MM-dd). */
export function getBookedSlots(dateKey: string): string[] {
  const rand = mulberry32(hashString(dateKey));
  return ALL_SLOTS.filter(() => rand() < 0.3);
}

export function getAvailableSlots(date: Date): string[] {
  if (isSunday(date) || isPastDay(date)) return [];
  const dateKey = toDateKey(date);
  const booked = getBookedSlots(dateKey);
  return ALL_SLOTS.filter((s) => !booked.includes(s));
}
