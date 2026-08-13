import { z } from "zod";

// numeri italiani: prefisso +39 opzionale, poi cellulare (3xx) o fisso, spazi opzionali
const ITALIAN_PHONE = /^(\+39)?\s?(3\d{2}|0\d{1,3})\s?\d{6,7}$/;

export const bookingFormSchema = z.object({
  firstName: z.string().min(1, "Il nome è obbligatorio"),
  lastName: z.string().min(1, "Il cognome è obbligatorio"),
  email: z.string().email("Inserisci un'email valida"),
  phone: z.string().regex(ITALIAN_PHONE, "Inserisci un numero di telefono italiano valido"),
  birthDate: z.string().min(1, "La data di nascita è obbligatoria"),
  goal: z.enum([
    "Perdita peso",
    "Aumento massa muscolare",
    "Miglioramento performance",
    "Benessere generale",
    "Altro",
  ]),
  notes: z.string().optional(),
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;
