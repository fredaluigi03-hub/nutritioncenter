import { describe, it, expect } from "vitest";
import { ALL_SLOTS, getAvailableSlots, getBookedSlots, isPastDay, isSunday, toDateKey } from "./booking";

describe("booking", () => {
  it("isSunday detects Sunday", () => {
    expect(isSunday(new Date("2026-08-16"))).toBe(true); // domenica
    expect(isSunday(new Date("2026-08-15"))).toBe(false); // sabato
  });

  it("isPastDay detects days before today", () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    expect(isPastDay(yesterday)).toBe(true);
    const future = new Date();
    future.setDate(future.getDate() + 10);
    expect(isPastDay(future)).toBe(false);
  });

  it("getBookedSlots is deterministic for the same date", () => {
    const a = getBookedSlots("2026-09-01");
    const b = getBookedSlots("2026-09-01");
    expect(a).toEqual(b);
  });

  it("getBookedSlots only returns slots from ALL_SLOTS", () => {
    const booked = getBookedSlots("2026-09-01");
    expect(booked.every((s) => ALL_SLOTS.includes(s))).toBe(true);
  });

  it("getAvailableSlots excludes booked slots and returns only ALL_SLOTS members", () => {
    const date = new Date("2026-09-01");
    const available = getAvailableSlots(date);
    const booked = getBookedSlots("2026-09-01");
    expect(available.every((s) => !booked.includes(s))).toBe(true);
    expect(available.every((s) => ALL_SLOTS.includes(s))).toBe(true);
  });

  it("getAvailableSlots returns nothing on Sunday", () => {
    expect(getAvailableSlots(new Date("2026-08-16"))).toEqual([]);
  });

  it("getAvailableSlots uses consistent local-time dateKey (regression: timezone fix)", () => {
    // For a date-string-constructed Date (which parses as UTC midnight),
    // verify that dateKey derivation (local time) is consistent with isSunday/isPastDay logic.
    // 2026-09-01 is a Tuesday, not in the past (from 2026-08-13), so should have available slots.
    const date = new Date("2026-09-01");
    const available = getAvailableSlots(date);
    // If timezone inconsistency existed, could return [] when it shouldn't.
    // Verify it doesn't: a future Tuesday should have some available slots.
    expect(!isSunday(date)).toBe(true);
    expect(!isPastDay(date)).toBe(true);
    expect(available.length).toBeGreaterThan(0);
  });

  it("toDateKey returns the exact local-calendar-day string, not a UTC-shifted one", () => {
    // Construct a Date via local-time components (like `new Date(year, monthIndex, day)`),
    // which is how the app builds the calendar's selected Date — no UTC parsing involved.
    // In positive-UTC timezones, a naive `toISOString().slice(0, 10)` would roll this back
    // one day; toDateKey must not.
    const localMidnight = new Date(2026, 7, 20); // 20 Aug 2026, local midnight (month is 0-indexed)
    expect(toDateKey(localMidnight)).toBe("2026-08-20");

    const anotherDay = new Date(2026, 0, 1); // 1 Jan 2026, local midnight
    expect(toDateKey(anotherDay)).toBe("2026-01-01");
  });
});
