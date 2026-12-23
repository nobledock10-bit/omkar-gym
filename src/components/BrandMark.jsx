/**
 * Minimal architectural brand mark for OMKAR GYM.
 */
export default function BrandMark({ light = false, showSub = false }) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="28"
        height="28"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          stroke={light ? '#F5F4F0' : '#111113'}
          strokeOpacity={light ? '0.28' : '0.2'}
          strokeWidth="2"
        />
        <circle
          cx="32"
          cy="32"
          r="14"
          stroke={light ? '#F5F4F0' : '#111113'}
          strokeWidth="5"
        />
        <rect x="44" y="13" width="7" height="7" fill="#DC2626" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[15px] font-extrabold uppercase tracking-[0.12em] ${
            light ? 'text-stoneCanvas' : 'text-ink'
          }`}
        >
          OMKAR GYM
        </span>
        {showSub && (
          <span
            className={`mt-1 font-mono text-[9px] uppercase tracking-[0.18em] ${
              light ? 'text-paperMuted' : 'text-inkMuted'
            }`}
          >
            MALAD EAST · MUMBAI
          </span>
        )}
      </span>
    </span>
  );
}
