import type { Config } from "tailwindcss";

/**
 * Design tokens extracted from the reference site.
 * To re-brand, change the `navy`, `brand` and `gold` scales below.
 */
const brand = {
  50: "#eef6fc",
  100: "#d7e9f8",
  200: "#b3d5f1",
  300: "#80b9e6",
  400: "#4797d6",
  500: "#2380c7",
  600: "#126cb5",
  700: "#0f5794",
  800: "#11497a",
  900: "#133e65",
};

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
      "3xl": "1920px",
    },
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem", lg: "2rem" },
    },
    extend: {
      colors: {
        navy: { 800: "#0e264f", 900: "#0a1c3d", 950: "#06122a" },
        brand,
        primary: brand,
        gold: {
          50: "#fdf8ea",
          100: "#faeecb",
          200: "#f4da94",
          300: "#eec35c",
          400: "#e8ad35",
          500: "#d99520",
          600: "#bd7518",
          700: "#9c5818",
        },
        canvas: token("canvas"),
        "canvas-2": token("canvas-2"),
        surface: token("surface"),
        "surface-2": token("surface-2"),
        ink: token("ink"),
        "ink-2": token("ink-2"),
        body: token("body"),
        muted: token("muted"),
        subtle: token("subtle"),
        faint: token("faint"),
        line: token("line"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "Cambria", "Times New Roman", "serif"],
      },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "fade-in": { "0%": { opacity: "0" }, to: { opacity: "1" } },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: { "0%": { backgroundPosition: "200% 0" }, to: { backgroundPosition: "-200% 0" } },
        "nav-progress": { "0%": { width: "0" }, to: { width: "90%" } },
      },
      animation: {
        marquee: "marquee var(--marquee-duration,40s) linear infinite",
        "fade-in": "fade-in .25s ease-out",
        "fade-up": "fade-up .6s cubic-bezier(.22,1,.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
