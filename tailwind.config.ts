import type { Config } from 'tailwindcss';
const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { bg: c('bg'), bg2: c('bg2'), surface: c('surface'), ink: c('text'), muted: c('muted'),
        line: c('line'), brand: c('brand'), 'brand-dark': c('brand-dark'), accent: c('accent'),
        ok: c('ok'), warn: c('warn'), bad: c('bad') },
      fontFamily: { sans: ['var(--font-inter)', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Text', 'system-ui', 'sans-serif'] },
      borderRadius: { glass: '24px' },
    },
  },
  plugins: [],
} satisfies Config;
