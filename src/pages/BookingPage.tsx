import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";
import { BookingCalendar } from "../components/booking/BookingCalendar";
import { TimeSlots } from "../components/booking/TimeSlots";
import { BookingForm } from "../components/booking/BookingForm";
import { BookingSummary } from "../components/booking/BookingSummary";
import type { BookingFormValues } from "../lib/bookingSchema";
import { useAuthStore } from "../store/authStore";
import { toDateKey } from "../lib/booking";

type Step = 1 | 2 | 3 | 4;

const stepVariants = {
  enter: { x: 40, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: -40, opacity: 0 },
};

export function BookingPage() {
  const [step, setStep] = useState<Step>(1);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [values, setValues] = useState<BookingFormValues | null>(null);
  const [done, setDone] = useState(false);
  const addBooking = useAuthStore((s) => s.addBooking);

  function handleFormSubmit(v: BookingFormValues) {
    setValues(v);
    setStep(4);
  }

  function handleConfirm() {
    if (!date || !time || !values) return;
    addBooking({
      id: crypto.randomUUID(),
      date: toDateKey(date),
      time,
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phone: values.phone,
      birthDate: values.birthDate,
      goal: values.goal,
      notes: values.notes,
    });
    // TODO: integrate real email service — oggi simula solo l'invio
    setDone(true);
  }

  if (done && date && time && values) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center px-6 pt-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md rounded-3xl border border-gold/30 bg-navy-panel/70 p-10 text-center"
        >
          <CheckCircle2 size={56} className="mx-auto text-gold" />
          <h1 className="mt-6 font-display text-2xl font-bold text-offwhite">Prenotazione confermata!</h1>
          <p className="mt-3 text-sm text-muted">
            {format(date, "dd/MM/yyyy")} alle {time} — {values.firstName} {values.lastName}
          </p>
          <p className="mt-2 text-xs text-muted">Riceverai una conferma via email.</p>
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
    <main className="min-h-[80vh] pt-24 lg:pt-32">
      <div className="mx-auto max-w-4xl px-6 pt-8 lg:px-10">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-teal-glow">
          <ArrowLeft size={16} /> Torna alla home
        </Link>

        <h1 className="mt-6 font-display text-2xl font-bold text-offwhite">Prenota la tua consulenza</h1>

        <div className="mt-10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="pb-16"
            >
              {step === 1 && (
                <div className="mx-auto max-w-md">
                  <BookingCalendar
                    selected={date}
                    onSelect={(d) => {
                      setDate(d);
                      setStep(2);
                    }}
                  />
                </div>
              )}

              {step === 2 && date && (
                <div className="mx-auto max-w-xl">
                  <TimeSlots
                    date={date}
                    selected={time}
                    onSelect={(t) => {
                      setTime(t);
                      setStep(3);
                    }}
                  />
                  <button
                    onClick={() => setStep(1)}
                    className="mt-6 rounded-full border border-white/15 px-6 py-2.5 font-sans text-sm text-offwhite hover:border-gold/50"
                  >
                    Indietro
                  </button>
                </div>
              )}

              {step === 3 && <BookingForm onSubmit={handleFormSubmit} />}

              {step === 4 && date && time && values && (
                <BookingSummary date={date} time={time} values={values} onConfirm={handleConfirm} onBack={() => setStep(3)} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
