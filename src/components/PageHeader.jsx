import { motion } from 'framer-motion';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

/**
 * Unified matte obsidian architectural page header used on all subpages
 * so the sticky transparent-to-frosted navbar remains high-contrast everywhere.
 */
export default function PageHeader({ indexLabel, title, accentWord, subtitle }) {
  return (
    <section className="relative overflow-hidden border-b border-obsidianBorder bg-obsidian pb-16 pt-36 text-stoneCanvas sm:pb-20 sm:pt-44">
      <div className="editorial-grid-dark pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-ember/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
          className="mono-label flex items-center gap-2.5 text-ember"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-ember" />
          <span>{indexLabel}</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: ARCHITECTURAL_EASE }}
          className="mt-5 max-w-4xl font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-5xl lg:text-6xl"
        >
          {title}{' '}
          {accentWord && <span className="text-ember">{accentWord}</span>}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: ARCHITECTURAL_EASE }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-paperMuted sm:text-lg"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
