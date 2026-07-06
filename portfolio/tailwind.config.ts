import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Neutral scale — near-black / near-white, never pure extremes.
        ink: {
          50: "#FAFAFA",
          100: "#F1F1F3",
          200: "#E3E3E6",
          300: "#C7C7CD",
          400: "#9A9AA2",
          500: "#6E6E77",
          600: "#4B4B52",
          700: "#2E2E33",
          800: "#1B1B1F",
          900: "#131316",
          950: "#0A0A0B",
        },
        // Single accent — a signal blue. Used sparingly.
        signal: {
          DEFAULT: "#3E63DD",
          soft: "#3E63DD1A",
          dim: "#274590",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 7vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.25rem, 4.5vw, 3.75rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      maxWidth: {
        content: "72rem",
      },
      transitionTimingFunction: {
        signal: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        pulse_line: {
          "0%, 100%": { transform: "scaleX(0.3)", opacity: "0.4" },
          "50%": { transform: "scaleX(1)", opacity: "1" },
        },
        fade_up: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulse_line: "pulse_line 3.2s ease-in-out infinite",
        fade_up: "fade_up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
