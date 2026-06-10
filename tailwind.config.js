/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#07060a",
          800: "#0d0a0f",
          700: "#15110f",
          600: "#1d1814",
        },
        sepia: {
          50: "#faf3e3",
          100: "#f1e6c8",
          200: "#e3d2a3",
          300: "#cfb578",
          400: "#b8985a",
          500: "#9a7a3f",
          600: "#7a5e2c",
          700: "#5c4621",
          800: "#3e2f17",
          900: "#251c0e",
        },
        gold: {
          DEFAULT: "#c9a96a",
          light: "#e8d6a8",
          deep: "#a07f44",
          glow: "#f4dfa0",
        },
        parchment: "#f5ead5",
        muted: "#b8a98c",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        serif: ['"EB Garamond"', "Georgia", "serif"],
        editorial: ['"Playfair Display"', "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.3em",
      },
      boxShadow: {
        book: "0 30px 60px -20px rgba(0,0,0,0.7), 0 18px 36px -18px rgba(201,169,106,0.18)",
        gold: "0 0 60px -10px rgba(201,169,106,0.45)",
      },
      backgroundImage: {
        "noise": "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.79  0 0 0 0 0.66  0 0 0 0 0.42  0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        "vignette": "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.65) 100%)",
        "gold-line": "linear-gradient(90deg, transparent, #c9a96a 50%, transparent)",
      },
      animation: {
        "fade-up": "fadeUp 1.2s ease-out forwards",
        "shimmer": "shimmer 6s ease-in-out infinite",
        "ink-bloom": "inkBloom 2s ease-out forwards",
      },
      keyframes: {
        fadeUp: { "0%": { opacity: "0", transform: "translateY(20px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        shimmer: { "0%, 100%": { opacity: "0.5" }, "50%": { opacity: "1" } },
        inkBloom: { "0%": { opacity: "0", filter: "blur(6px)" }, "100%": { opacity: "1", filter: "blur(0)" } },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
