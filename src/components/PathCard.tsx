import { motion, useMotionTemplate } from "framer-motion";
import { Dumbbell, Leaf } from "lucide-react";
import { useTilt } from "../hooks/useTilt";
import type { paths } from "../data/content";

const icons = { dumbbell: Dumbbell, leaf: Leaf };

export function PathCard({ path, index }: { path: (typeof paths)[number]; index: number }) {
  const tilt = useTilt(6);
  const Icon = icons[path.icon as keyof typeof icons];
  const glowBg = useMotionTemplate`radial-gradient(circle at ${tilt.glowX} ${tilt.glowY}, rgba(94,235,212,0.15), transparent 60%)`;

  return (
    <div ref={tilt.ref} onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave} style={{ perspective: 1000 }}>
      <motion.div
        style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformStyle: "preserve-3d" }}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-navy-panel/70 p-9 lg:p-10"
      >
        {/* icona decorativa di sfondo, bassa opacità */}
        <Icon
          size={220}
          strokeWidth={1}
          className="pointer-events-none absolute -bottom-10 -right-10 text-teal opacity-[0.06]"
        />

        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glowBg }}
        />

        <div className="relative mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal/10 text-teal-glow">
          <Icon size={32} strokeWidth={1.75} />
        </div>

        <h3 className="relative font-display text-2xl font-semibold text-offwhite">{path.title}</h3>
        <p className="relative mt-3 text-sm leading-relaxed text-muted">{path.description}</p>

        <ul className="relative mt-6 space-y-3">
          {path.bullets.map((b, i) => (
            <motion.li
              key={b}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.6 }}
              transition={{ delay: 0.08 * i + index * 0.05, duration: 0.4 }}
              className="flex items-start gap-2.5 text-sm text-offwhite/90"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-glow" />
              {b}
            </motion.li>
          ))}
        </ul>

        <div className="relative mt-8 flex items-baseline gap-2 border-t border-white/10 pt-5">
          <span className="font-mono text-2xl font-bold text-teal-glow">{path.stat.value}</span>
          <span className="text-xs text-muted">{path.stat.label}</span>
        </div>
      </motion.div>
    </div>
  );
}
