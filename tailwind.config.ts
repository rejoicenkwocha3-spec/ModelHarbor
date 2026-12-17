import type { Config } from 'tailwindcss';
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000', navy: '#010120', magenta: '#ef2cc1', orange: '#fc4c02',
        lilac: '#caaef5', purple: { 1: '#bdbbff', 2: '#dfddfe', 3: '#ede4fc', cards: '#70549b' },
        cyan: { 1: '#70e9f0', 2: '#c8f6f9', 3: '#ebfbfc' }, blue: { 0: '#197ecf', 1: '#9bcdf5', 2: '#c1dff9' },
        pink: { 1: '#f7b0df', 2: '#fde3f6' }, coral: '#ff9569', peach: { 1: '#febea3', 2: '#ffdccd' },
        indigo1: '#8ea1ff', promo: '#689d61',
      },
      fontFamily: {
        sans: ['"Figtree Variable"', 'Figtree', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'Menlo', 'monospace'],
      },
      boxShadow: { drop: '0 4px 10px #0101201a', card: '0 1px 2px #01012010, 0 8px 24px #01012008' },
      maxWidth: { page: '1360px' },
    },
  },
  plugins: [],
} satisfies Config;
