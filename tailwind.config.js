/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: "var(--color-sage)",
        forest: "var(--color-forest)",
        "forest-deep": "var(--color-forest-deep)",
        ivory: "var(--color-ivory)",
        sand: "var(--color-sand)",
        olive: "var(--color-olive)",
        charcoal: "var(--color-charcoal)",
        "charcoal-muted": "var(--color-charcoal-muted)",
        pure: "var(--color-white)",
      },
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        heroSerif: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Manrope"', "system-ui", "-apple-system", "sans-serif"],
      },
      maxWidth: {
        editorial: "82rem",
      },
      letterSpacing: {
        editorial: "0.16em",
      },
    },
  },
  plugins: [],
};
