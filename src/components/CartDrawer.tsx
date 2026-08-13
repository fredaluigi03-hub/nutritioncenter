import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, setQuantity, removeItem, totalPrice } = useCartStore();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col border-l border-white/10 bg-navy-deep sm:w-[420px]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <h2 className="font-display text-lg font-semibold text-offwhite">Il tuo carrello</h2>
              <button onClick={onClose} aria-label="Chiudi carrello" className="text-muted hover:text-offwhite">
                <X size={22} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <ShoppingBag size={40} className="text-muted" />
                <p className="text-sm text-muted">Il tuo carrello è vuoto</p>
              </div>
            ) : (
              <ul className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-4 border-b border-white/5 pb-4">
                    <div
                      className="h-16 w-16 shrink-0 rounded-xl"
                      style={{
                        background: product.image
                          ? `url(${product.image}) center/cover`
                          : `radial-gradient(circle at 35% 30%, ${product.color ?? "#17b8a6"}55, transparent 60%), linear-gradient(160deg, #123338, #0a1f22)`,
                      }}
                    />
                    <div className="flex-1">
                      <p className="font-sans text-sm font-medium text-offwhite">{product.name}</p>
                      <p className="mt-0.5 font-mono text-xs text-muted">€{product.price.toFixed(2)} cad.</p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          onClick={() => setQuantity(product.id, quantity - 1)}
                          aria-label="Diminuisci quantità"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-muted hover:border-gold hover:text-gold"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-5 text-center font-mono text-xs text-offwhite">{quantity}</span>
                        <button
                          onClick={() => setQuantity(product.id, quantity + 1)}
                          aria-label="Aumenta quantità"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-muted hover:border-gold hover:text-gold"
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          onClick={() => removeItem(product.id)}
                          aria-label="Rimuovi dal carrello"
                          className="ml-auto text-muted hover:text-red-400"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <p className="font-mono text-sm text-offwhite">€{(product.price * quantity).toFixed(2)}</p>
                  </li>
                ))}
              </ul>
            )}

            {items.length > 0 && (
              <div className="border-t border-white/10 px-6 py-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-muted">Totale</span>
                  <span className="font-mono text-xl font-semibold text-offwhite">€{totalPrice().toFixed(2)}</span>
                </div>
                <Link
                  to="/checkout"
                  onClick={onClose}
                  className="block w-full rounded-full bg-gold px-6 py-3.5 text-center font-sans text-sm font-semibold text-navy-deep transition-all hover:bg-gold-glow"
                >
                  Procedi al checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
