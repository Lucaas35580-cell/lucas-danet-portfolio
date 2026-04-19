import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        violet: {
          DEFAULT: "#6c5ff0",
          50: "#f0effe",
          100: "#e3e1fd",
          200: "#cbc6fb",
          300: "#a99cf7",
          400: "#8572f3",
          500: "#6c5ff0",
          600: "#5540e3",
          700: "#4730cc",
          800: "#3b29a6",
          900: "#332584",
        },
        cyan: {
          DEFAULT: "#0fbcb8",
          50: "#edfffe",
          100: "#c8fffe",
          200: "#90fffd",
          300: "#4dfbf9",
          400: "#1aeded",
          500: "#0fbcb8",
          600: "#069896",
          700: "#097977",
          800: "#0d5f5e",
          900: "#104f4e",
        },
        dark: {
          DEFAULT: "#0d0d14",
          100: "#13131f",
          200: "#1a1a2e",
          300: "#22223b",
          400: "#2d2d4a",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "grid-pattern":
          "linear-gradient(rgba(108,95,240,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(108,95,240,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
