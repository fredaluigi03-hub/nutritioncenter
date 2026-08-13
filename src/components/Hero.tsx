import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { hero, nutritionist } from "../data/content";
import { HeroSilhouette } from "./HeroSilhouette";
import { useTilt } from "../hooks/useTilt";

export function Hero() {
  const tilt = useTilt(8);

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24 lg:pt-44 lg:pb-32">
      {/* sfondo: glow radiale */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-teal/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(10,31,34,0.6))]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-balance font-display text-4xl font-bold leading-[1.08] text-offwhite sm:text-5xl lg:text-[3.4rem]"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-6 max-w-xl text-balance text-lg text-muted"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href={hero.ctaPrimary.href}
              className="rounded-full bg-teal px-7 py-3.5 font-sans text-sm font-semibold text-navy-deep transition-all hover:bg-teal-glow hover:shadow-[0_0_32px_rgba(94,235,212,0.55)]"
            >
              {hero.ctaPrimary.label}
            </a>
            <Link
              to={hero.ctaSecondary.href}
              className="rounded-full border border-white/15 px-7 py-3.5 font-sans text-sm font-semibold text-offwhite transition-colors hover:border-teal/60 hover:text-teal-glow"
            >
              {hero.ctaSecondary.label}
            </Link>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.55 } } }}
            className="mt-14 grid grid-cols-3 gap-4"
          >
            {hero.stats.map((s) => (
              <motion.div
                key={s.label}
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                className="rounded-2xl border border-white/10 bg-navy-panel/60 p-4 backdrop-blur-sm"
              >
                <div className="font-mono text-2xl font-semibold text-teal-glow">
                  {s.value}
                  <span className="text-base">{s.suffix}</span>
                </div>
                <div className="mt-1 text-xs text-muted">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div
          ref={tilt.ref}
          onMouseMove={tilt.onMouseMove}
          onMouseLeave={tilt.onMouseLeave}
          style={{ perspective: 1000 }}
          className="relative mx-auto w-full max-w-md"
        >
          <motion.div
            style={{
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
              transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative rounded-[2rem] border border-white/10 bg-gradient-to-b from-navy-panel to-navy-deep p-8 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-teal/10 via-transparent to-transparent" />
            <HeroSilhouette className="mx-auto h-[420px] w-auto" />

            <div className="absolute left-6 top-6 rounded-full border border-teal/30 bg-navy-deep/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-teal-glow">
              Performance
            </div>
            <div className="absolute right-6 top-6 rounded-full border border-teal/30 bg-navy-deep/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-teal-glow">
              Trasformazione
            </div>
          </motion.div>

          {/* foto reale della nutrizionista, integrata nella composizione hero */}
          <motion.a
            href="#chi-siamo"
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="group absolute -bottom-8 -left-6 w-28 overflow-hidden rounded-2xl border border-teal/30 shadow-[0_20px_50px_-15px_rgba(23,184,166,0.5)] sm:-left-10 sm:w-32"
          >
            <img
              src={nutritionist.photo}
              alt={nutritionist.name}
              className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-2.5">
              <p className="font-mono text-[9px] uppercase leading-tight tracking-wider text-teal-glow">
                {nutritionist.name}
              </p>
              <p className="text-[9px] text-muted">Seguito personalmente da lei</p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
