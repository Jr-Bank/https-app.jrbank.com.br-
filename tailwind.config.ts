import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0B0B09",
          900: "#0E0E0C",
          800: "#15140F",
          700: "#1A1A14",
          600: "#23221B",
          500: "#2E2C24",
          400: "#3A382F",
          300: "#5C594D",
          200: "#8A857B",
          100: "#C9C4B6",
          50: "#F2EFE8",
        },
        diesel: {
          50: "#FFF1E4",
          100: "#FFD9B5",
          200: "#FFB377",
          300: "#FF8A3D",
          400: "#FF6A1F",
          500: "#E5520D",
          600: "#B33D05",
          700: "#7E2B03",
        },
        brass: {
          100: "#F1DDA6",
          200: "#E2C57E",
          300: "#C9A961",
          400: "#A88848",
          500: "#806632",
        },
        oxide: {
          400: "#5B8C6B",
          500: "#3F6E50",
          600: "#2C5238",
        },
        rust: {
          400: "#C8503A",
          500: "#A33A26",
          600: "#7A2A1B",
        },
        signal: {
          warn: "#E0B341",
          info: "#5B8FB9",
        },
      },
      fontFamily: {
        display: ["'Instrument Serif'", "ui-serif", "Georgia", "serif"],
        sans: ["'Geist'", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        tightish: "-0.02em",
        widerish: "0.14em",
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
        grain:
          "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
        spark:
          "radial-gradient(circle at 20% 0%, rgba(255,106,31,0.18), transparent 45%), radial-gradient(circle at 90% 100%, rgba(201,169,97,0.10), transparent 50%)",
      },
      boxShadow: {
        plate: "0 1px 0 rgba(255,255,255,0.04) inset, 0 0 0 1px rgba(255,255,255,0.04), 0 24px 48px -24px rgba(0,0,0,0.6)",
        ember: "0 0 0 1px rgba(255,106,31,0.35), 0 12px 30px -12px rgba(255,106,31,0.45)",
      },
      keyframes: {
        emberPulse: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        ember: "emberPulse 2.4s ease-in-out infinite",
        rise: "rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        scan: "scan 4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
