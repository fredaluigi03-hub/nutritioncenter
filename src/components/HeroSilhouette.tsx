import { motion } from "framer-motion";

// Silhouette umana stilizzata, divisa in due metà: sinistra angolare (Performance),
// destra morbida/curva (Trasformazione). Le linee si "disegnano" al mount (stroke-draw).
const angularPaths = [
  // testa (metà sinistra, sfaccettata)
  "M150 32 L128 40 L120 62 L126 86 L150 96",
  // spalla + braccio (segmenti dritti, gomito marcato)
  "M150 100 L100 112 L74 150 L86 172 L70 214 L84 236",
  // busto (taper dritto)
  "M148 104 L120 150 L112 200 L118 252",
  // gamba (ginocchio marcato)
  "M118 258 L100 300 L108 340 L96 386 L104 430",
];

const curvedPaths = [
  // testa (metà destra, morbida)
  "M150 32 C172 40 180 62 174 86 C170 92 160 95 150 96",
  // spalla + braccio (curve fluide)
  "M150 100 C202 108 224 140 220 172 C218 196 232 214 224 238",
  // busto (curva morbida)
  "M152 104 C182 150 190 200 184 252",
  // gamba (curva continua)
  "M184 258 C202 300 196 340 208 386 C212 402 206 418 202 430",
];

const spine = "M150 96 L150 258";

function DrawPath({
  d,
  delay,
  color,
  glowId,
}: {
  d: string;
  delay: number;
  color: string;
  glowId: string;
}) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      filter={`url(#${glowId})`}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.4, delay, ease: [0.65, 0, 0.35, 1] }}
    />
  );
}

export function HeroSilhouette({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 460"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Silhouette Elite Nutrition Center: metà performance e metà trasformazione"
    >
      <defs>
        <filter id="glow-teal" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glow-teal-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <motion.line
        x1={150}
        y1={0}
        x2={150}
        y2={460}
        stroke="#17b8a6"
        strokeWidth={1}
        strokeDasharray="2 6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ duration: 1, delay: 0.2 }}
      />

      {angularPaths.map((d, i) => (
        <DrawPath key={`a-${i}`} d={d} delay={0.3 + i * 0.15} color="#5eebd4" glowId="glow-teal" />
      ))}
      {curvedPaths.map((d, i) => (
        <DrawPath key={`c-${i}`} d={d} delay={0.3 + i * 0.15} color="#17b8a6" glowId="glow-teal-soft" />
      ))}
      <DrawPath d={spine} delay={0.2} color="#eaf6f4" glowId="glow-teal-soft" />

      {/* punti di giuntura, pulsano dopo il disegno */}
      {[
        [150, 96],
        [150, 258],
        [120, 150],
        [184, 150],
      ].map(([cx, cy], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r={3}
          fill="#5eebd4"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0.6], scale: [0, 1.4, 1] }}
          transition={{ duration: 0.8, delay: 1.4 + i * 0.1 }}
        />
      ))}
    </svg>
  );
}
