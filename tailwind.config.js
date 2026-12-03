/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "var(--color-navy)",
        "navy-dark": "var(--color-navy-dark)",
        sky: "var(--color-sky)",
        pure: "var(--color-white)",
        ice: "var(--color-ice)",
        "soft-blue": "var(--color-soft-blue)",
        ink: "var(--color-ink)",
        muted: "var(--color-muted)",
        line: "var(--border-subtle)",
        "line-strong": "var(--border-strong)",
      },
      fontFamily: {
        sans: ['"Manrope"', "system-ui", "-apple-system", "sans-serif"],
      },
      maxWidth: {
        editorial: "82rem",
      },
    },
  },
  plugins: [],
};
