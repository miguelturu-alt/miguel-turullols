import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-quicksand)", "system-ui", "sans-serif"],
        display: ["var(--font-fredoka)", "var(--font-quicksand)", "system-ui", "sans-serif"],
      },
      colors: {
        parchment: {
          50: "#FFFDF7",
          100: "#FFF9E6",
          200: "#FFF3CC",
          300: "#FFE8A3",
          400: "#FFD866",
          500: "#FFC933",
          600: "#E6A800",
          700: "#7A5800",
          800: "#5C4200",
          900: "#3D2A00",
        },
        myth: {
          50:  "#FFF4EE",
          100: "#FFE0CC",
          200: "#FFB894",
          300: "#F28558",
          400: "#E06030",
          500: "#A83E15",
          600: "#83300F",
          700: "#612409",
          800: "#461A07",
          900: "#2F1104",
        },
        azure: {
          50:  "#F0F4FF",
          100: "#DDE6FF",
          200: "#B3C7FF",
          300: "#809FFF",
          400: "#5C82FF",
          500: "#3D6AFF",
          600: "#1A4FFF",
          700: "#0039E6",
          800: "#002DB3",
          900: "#001F80",
        },
        forest: {
          50: "#ECFDF5",
          100: "#D1FAE5",
          200: "#A7F3D0",
          300: "#6EE7B7",
          400: "#34D399",
          500: "#10B981",
          600: "#059669",
          700: "#047857",
          800: "#065F46",
          900: "#064E3B",
        },
        night: {
          50: "#F5F3FF",
          100: "#EDE9FE",
          200: "#DDD6FE",
          300: "#C4B5FD",
          400: "#A78BFA",
          500: "#8B5CF6",
          600: "#7C3AED",
          700: "#6D28D9",
          800: "#1E1145",
          900: "#140D2E",
          950: "#0B0618",
        },
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
