/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        card: '#0D0D10',
        offwhite: '#F4F4F5',
        slate: '#A1A1AA',
      },
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "'Inter'", "'Inter Variable'", "system-ui", "sans-serif"],
        sans: ["'Inter'", "'Inter Variable'", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'JetBrains Mono'", "'Geist Mono Variable'", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
