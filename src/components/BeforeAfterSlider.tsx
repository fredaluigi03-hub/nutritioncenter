import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfterSlider({
  prima,
  dopo,
  label,
  className,
}: {
  prima: string;
  dopo: string;
  label?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(50);
  const dragging = useRef(false);

  // tilt 3D leggero on-hover (desktop only, disattivato su touch/mobile)
  const tx = useMotionValue(0.5);
  const ty = useMotionValue(0.5);
  const springX = useSpring(tx, { stiffness: 200, damping: 22 });
  const springY = useSpring(ty, { stiffness: 200, damping: 22 });
  const rotateX = useTransform(springY, [0, 1], [5, -5]);
  const rotateY = useTransform(springX, [0, 1], [-5, 5]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(96, Math.max(4, pct)));
  }, []);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  }
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (dragging.current) updateFromClientX(e.clientX);
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect && window.matchMedia("(hover: hover)").matches) {
      tx.set((e.clientX - rect.left) / rect.width);
      ty.set((e.clientY - rect.top) / rect.height);
    }
  }
  function onPointerUp() {
    dragging.current = false;
  }
  function onMouseLeave() {
    tx.set(0.5);
    ty.set(0.5);
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onMouseLeave}
      style={{ perspective: 1000 }}
      className={`group relative select-none overflow-hidden rounded-2xl border border-white/10 bg-navy-panel ${className ?? ""}`}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[3/4] w-full cursor-ew-resize touch-pan-y"
      >
        {/* DOPO: immagine base, sempre a piena larghezza */}
        <img
          src={dopo}
          alt={`${label ?? ""} — dopo`}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* PRIMA: stessa immagine a piena dimensione, clippata via clip-path */}
        <img
          src={prima}
          alt={`${label ?? ""} — prima`}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        />

        {/* linea divisore glow */}
        <div
          className="absolute inset-y-0 w-0.5 bg-teal-glow shadow-[0_0_16px_rgba(94,235,212,0.9)]"
          style={{ left: `${percent}%`, transform: "translateX(-50%)" }}
        />

        {/* maniglia */}
        <div
          className="absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-teal-glow/60 bg-navy-deep/90 text-teal-glow shadow-[0_0_20px_rgba(94,235,212,0.5)]"
          style={{ left: `${percent}%`, transform: "translate(-50%, -50%)" }}
        >
          <MoveHorizontal size={18} />
        </div>

        {/* etichette angoli */}
        <span className="absolute left-3 top-3 rounded-full bg-navy-deep/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-teal-glow">
          Prima
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-navy-deep/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-teal-glow">
          Dopo
        </span>
        {label && (
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-navy-deep/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
