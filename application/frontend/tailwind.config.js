/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#07080C",
          surface: "#0E1017",
          card: "#141722",
          border: "rgba(255, 255, 255, 0.09)",
        },
        paper: {
          DEFAULT: "#F5F4EE",
          dim: "#C5C4BE",
          muted: "#8E92A4",
        },
        lime: {
          DEFAULT: "#D4FF32",
          bright: "#E2FF5A",
          muted: "#A6CC17",
          bg: "rgba(212, 255, 50, 0.10)",
        },
        magenta: {
          DEFAULT: "#FF1A75",
          bright: "#FF4D94",
          dark: "#B8004B",
          bg: "rgba(255, 26, 117, 0.12)",
        },
        lavender: {
          DEFAULT: "#8B5CF6",
          light: "#DDD6FE",
          soft: "#C4B5FD",
          bg: "rgba(139, 92, 246, 0.12)",
        },
        cyber: {
          darkest: "#07080C",
          primary: "#0E1017",
          secondary: "#141722",
          surface: "#1A1E2D",
          hover: "#22273B",
          cyan: "#38BDF8",
          violet: "#8B5CF6",
          rose: "#FF1A75",
          amber: "#F59E0B",
          emerald: "#D4FF32",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px -2px rgba(6, 182, 212, 0.35)',
        'glow-violet': '0 0 20px -2px rgba(139, 92, 246, 0.35)',
        'glow-rose': '0 0 20px -2px rgba(244, 63, 94, 0.35)',
      },
    },
  },
  plugins: [],
}
