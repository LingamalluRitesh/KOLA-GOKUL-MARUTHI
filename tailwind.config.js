/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--color-paper-rgb) / <alpha-value>)",
        ink: {
          DEFAULT: "rgb(var(--color-ink-rgb) / <alpha-value>)",
          muted: "rgb(var(--color-ink-muted-rgb) / <alpha-value>)",
          faint: "rgb(var(--color-ink-faint-rgb) / <alpha-value>)",
          subtle: "rgb(var(--color-ink-subtle-rgb) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--color-accent-rgb) / <alpha-value>)",
          deep: "rgb(var(--color-accent-deep-rgb) / <alpha-value>)",
          lift: "rgb(var(--color-accent-lift-rgb) / <alpha-value>)",
        },
        rule: {
          DEFAULT: "rgba(20, 19, 17, 0.12)",
          soft: "rgba(20, 19, 17, 0.07)",
          mid: "rgba(20, 19, 17, 0.10)",
        },
      },
      fontFamily: {
        display: ["'Bricolage Grotesque'", "sans-serif"],
        body: ["'Instrument Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      animation: {
        "marquee-x": "marquee 35s linear infinite",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.6 },
        },
      },
    },
  },
  plugins: [],
};
