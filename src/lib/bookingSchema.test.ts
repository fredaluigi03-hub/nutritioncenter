import { describe, it, expect } from "vitest";
import { bookingFormSchema } from "./bookingSchema";

const valid = {
  firstName: "Marco",
  lastName: "Rossi",
  email: "marco@example.com",
  phone: "333 1234567",
  birthDate: "1990-01-01",
  goal: "Aumento massa muscolare" as const,
  notes: "",
};

describe("bookingFormSchema", () => {
  it("accepts a fully valid payload", () => {
    expect(bookingFormSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const result = bookingFormSchema.safeParse({ ...valid, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid Italian phone number", () => {
    const result = bookingFormSchema.safeParse({ ...valid, phone: "123" });
    expect(result.success).toBe(false);
  });

  it("accepts a phone with +39 prefix", () => {
    const result = bookingFormSchema.safeParse({ ...valid, phone: "+39 333 1234567" });
    expect(result.success).toBe(true);
  });

  it("rejects a missing required field", () => {
    const { firstName: _firstName, ...rest } = valid;
    const result = bookingFormSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it("rejects an invalid goal", () => {
    const result = bookingFormSchema.safeParse({ ...valid, goal: "Non esiste" });
    expect(result.success).toBe(false);
  });

  it("notes is optional", () => {
    const { notes: _notes, ...rest } = valid;
    expect(bookingFormSchema.safeParse(rest).success).toBe(true);
  });
});
