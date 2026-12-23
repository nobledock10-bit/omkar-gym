/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        stoneCanvas: '#F5F4F0',
        obsidian: '#0A0A0B',
        obsidianCard: '#141416',
        obsidianBorder: '#242428',
        ink: '#111113',
        inkMuted: '#52525B',
        paperMuted: '#A1A1AA',
        ember: '#DC2626',
        emberHover: '#B91C1C',
        emberGlow: '#EF4444',
        hairline: '#E4E4E7',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        script: ['"Kaushan Script"', 'cursive'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
        tight: '-0.02em',
        editorial: '0.14em',
      },
      transitionTimingFunction: {
        architectural: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
