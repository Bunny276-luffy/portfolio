/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#09090B',
        card: '#121215',
        offwhite: '#F4F4F5',
        slate: '#A1A1AA',
        emerald: {
          DEFAULT: '#10B981',
          glow: 'rgba(16, 185, 129, 0.16)',
        },
      },
      fontFamily: {
        sans: ["'Inter Variable'", "system-ui", "-apple-system", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
        mono: ["'Geist Mono Variable'", "monospace"],
      },
    },
  },
  plugins: [],
};
