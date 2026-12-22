import { ArrowUpRight } from 'lucide-react';

/**
 * Reusable architectural image frame with mandatory cursor hover physics:
 * - overflow-hidden frame
 * - smooth scale(1.06) duration-700 ease-out + subtle brightness/contrast shift
 * - sliding minimal corner badge / arrow (↗)
 * - subtle border transition toward ember / charcoal
 */
export default function ArchitecturalFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  badge = null,
  showArrow = true,
  dark = false,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}) {
  const borderClass = dark
    ? 'border-obsidianBorder group-hover:border-ember/70'
    : 'border-hairline group-hover:border-ink/40';

  return (
    <div
      className={`relative overflow-hidden border transition-colors duration-500 ${borderClass} ${
        dark ? 'bg-obsidianCard' : 'bg-zinc-900'
      } ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:brightness-105 group-hover:contrast-[1.04] ${imgClassName}`}
      />

      {/* Subtle architectural gradient vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />

      {/* Top-left optional mono badge */}
      {badge && (
        <span className="pointer-events-none absolute left-3.5 top-3.5 border border-white/20 bg-obsidian/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stoneCanvas backdrop-blur-sm transition-colors duration-300 group-hover:border-ember/70">
          {badge}
        </span>
      )}

      {/* Corner arrow indicator sliding into view on hover */}
      {showArrow && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 right-3.5 flex h-9 w-9 translate-y-2 items-center justify-center border border-white/25 bg-obsidian/85 text-stoneCanvas opacity-0 backdrop-blur-sm transition-all duration-500 ease-architectural group-hover:translate-y-0 group-hover:border-ember group-hover:bg-ember group-hover:opacity-100"
        >
          <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
        </span>
      )}
    </div>
  );
}
