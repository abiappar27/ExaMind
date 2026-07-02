/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        ink:    "#08070E",
        void:   "#100E1A",
        panel:  "#16132B",
        rim:    "#2A2450",
        violet: "#7C3AED",
        grape:  "#5B21B6",
        glow:   "#A78BFA",
        spark:  "#C4B5FD",
        ember:  "#F59E0B",
        danger: "#EF4444",
        safe:   "#22C55E",
        muted:  "#64748B",
        fog:    "#94A3B8",
        snow:   "#F1F5F9",
      },
    },
  },
  plugins: [],
};
