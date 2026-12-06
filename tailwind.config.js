/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#050507',
        chalk: '#FFFFFF',
        silver: '#A1A1AA',
        line: 'rgba(255, 255, 255, 0.08)',
      },
      fontFamily: {
        sans: ["'Inter Variable'", "system-ui", "-apple-system", "sans-serif"],
        display: ["'Inter Variable'", "system-ui", "-apple-system", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
        mono: ["'Geist Mono Variable'", "monospace"],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.025em',
        micro: '0.14em',
      },
    },
  },
  plugins: [],
}
