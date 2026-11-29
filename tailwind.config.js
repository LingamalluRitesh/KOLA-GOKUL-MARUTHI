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
        paper: "var(--color-paper, #E1DDD3)",
        ink: {
          DEFAULT: "var(--color-ink, #141311)",
          muted: "var(--color-ink-muted, #524F49)",
          faint: "var(--color-ink-faint, #8C877D)",
          subtle: "var(--color-ink-subtle, #B8B3A8)",
        },
        accent: {
          DEFAULT: "var(--color-accent, #013CD8)",
          deep: "var(--color-accent-deep, #022F97)",
          lift: "var(--color-accent-lift, #6E93FF)",
        },
        rule: "var(--color-rule, rgba(20, 19, 17, 0.12))",
      },
      fontFamily: {
        display: ["'Bricolage Grotesque'", "sans-serif"],
        body: ["'Instrument Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      animation: {
        "marquee-x": "marquee 35s linear infinite",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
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
