import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LogOut, User } from "lucide-react";
import { useAuthStore } from "../store/authStore";

// TODO: integrate real Google OAuth — oggi è solo un bottone mock che mostra un toast
function GoogleButtonMock({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white px-4 py-2.5 font-sans text-sm font-medium text-[#1f1f1f] hover:bg-white/90"
    >
      <svg width="16" height="16" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1a11 11 0 0 0-9.82 6.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38z" />
      </svg>
      Accedi con Google
    </button>
  );
}

export function AuthDropdown({ toastMessage }: { toastMessage: (msg: string) => void }) {
  const [open, setOpen] = useState(false);
  const { user, loginDemo, logout } = useAuthStore();

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Account"
        className="flex items-center gap-2 rounded-full border border-white/10 px-2 py-1.5 text-offwhite transition-colors hover:border-gold/50"
      >
        {user ? (
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold font-mono text-xs font-semibold text-navy-deep">
            {user.avatar}
          </span>
        ) : (
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
            <User size={16} />
          </span>
        )}
        {user && <span className="hidden pr-1 font-sans text-sm sm:inline">Ciao, {user.name}</span>}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-white/10 bg-navy-panel shadow-xl"
            >
              {user ? (
                <div className="flex flex-col p-2">
                  <Link
                    to="/account"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-2.5 text-left font-sans text-sm text-offwhite hover:bg-white/5"
                  >
                    I miei ordini e prenotazioni
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setOpen(false);
                    }}
                    className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-left font-sans text-sm text-offwhite hover:bg-white/5"
                  >
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3 p-4">
                  <GoogleButtonMock
                    onClick={() => {
                      toastMessage("Funzionalità in arrivo");
                      setOpen(false);
                    }}
                  />
                  <button
                    onClick={() => {
                      loginDemo();
                      setOpen(false);
                    }}
                    className="w-full rounded-full bg-gold px-4 py-2.5 font-sans text-sm font-semibold text-navy-deep hover:bg-gold-glow"
                  >
                    Account Demo
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
