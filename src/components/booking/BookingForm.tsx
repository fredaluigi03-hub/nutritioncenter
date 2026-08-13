import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Info } from "lucide-react";
import { bookingFormSchema, type BookingFormValues } from "../../lib/bookingSchema";
import { useAuthStore } from "../../store/authStore";

const GOALS: BookingFormValues["goal"][] = [
  "Perdita peso",
  "Aumento massa muscolare",
  "Miglioramento performance",
  "Benessere generale",
  "Altro",
];

const TIPS = [
  "Pesarti a digiuno, almeno 2 ore dopo l'ultimo pasto",
  "Portare con te eventuali referti medici recenti",
  "Annotare le tue abitudini alimentari degli ultimi 3 giorni",
  "Vestire abiti comodi",
];

export function BookingForm({ onSubmit }: { onSubmit: (values: BookingFormValues) => void }) {
  const user = useAuthStore((s) => s.user);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: user
      ? { firstName: user.name, lastName: user.surname, email: user.email, phone: user.phone }
      : undefined,
  });

  const fieldClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-navy-panel/60 px-4 py-3 text-sm text-offwhite placeholder:text-muted disabled:opacity-70 ${
      hasError ? "border-red-500" : "border-white/15 focus:border-gold"
    }`;

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="h-fit rounded-2xl border border-gold/30 bg-gold/5 p-6">
        <div className="mb-3 flex items-center gap-2 text-gold">
          <Info size={18} />
          <p className="font-sans text-sm font-semibold">Per una consulenza ottimale ti consigliamo di:</p>
        </div>
        <ul className="space-y-2 text-sm text-muted">
          {TIPS.map((tip) => (
            <li key={tip} className="flex gap-2">
              <span className="text-gold">·</span> {tip}
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <input
              {...register("firstName")}
              disabled={!!user}
              placeholder="Nome"
              className={fieldClass(!!errors.firstName)}
            />
            {errors.firstName && <p className="mt-1 text-xs text-red-400">{errors.firstName.message}</p>}
          </div>
          <div>
            <input
              {...register("lastName")}
              disabled={!!user}
              placeholder="Cognome"
              className={fieldClass(!!errors.lastName)}
            />
            {errors.lastName && <p className="mt-1 text-xs text-red-400">{errors.lastName.message}</p>}
          </div>
        </div>

        <div>
          <input
            {...register("email")}
            disabled={!!user}
            type="email"
            placeholder="Email"
            className={fieldClass(!!errors.email)}
          />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
        </div>

        <div>
          <input
            {...register("phone")}
            disabled={!!user}
            type="tel"
            placeholder="Telefono"
            className={fieldClass(!!errors.phone)}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-muted">Data di nascita</label>
          <input type="date" {...register("birthDate")} className={fieldClass(!!errors.birthDate)} />
          {errors.birthDate && <p className="mt-1 text-xs text-red-400">{errors.birthDate.message}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-muted">Obiettivo</label>
          <select {...register("goal")} className={fieldClass(!!errors.goal)} defaultValue="">
            <option value="" disabled>
              Seleziona un obiettivo
            </option>
            {GOALS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {errors.goal && <p className="mt-1 text-xs text-red-400">{errors.goal.message}</p>}
        </div>

        <div>
          <textarea
            {...register("notes")}
            placeholder="Note aggiuntive (opzionale)"
            rows={3}
            className={fieldClass(false)}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-gold px-6 py-3.5 font-sans text-sm font-semibold text-navy-deep transition-all hover:bg-gold-glow"
        >
          Continua
        </button>
      </form>
    </div>
  );
}
