import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        terminal: {
          bg: "#050806",
          panel: "#08110c",
          line: "#1d4229",
          green: "#7dff9a",
          soft: "#b8c9bb",
          dim: "#5f8368",
          yellow: "#ffe28a",
          red: "#ff9494",
          blue: "#75cfff",
        },
        brand: {
          50: "#eefbf2",
          100: "#d7f6e0",
          200: "#b2edc4",
          300: "#7dde9f",
          400: "#44c676",
          500: "#22aa58",
          600: "#168844",
          700: "#146c38",
          800: "#145630",
          900: "#12472a",
          950: "#052715",
        },
        dark: {
          bg: "#080b09",
          card: "#0d1410",
          hover: "#131e18",
          border: "#1d3224",
          muted: "#8ca893",
        }
      },
      fontFamily: {
        mono: ["SFMono-Regular", "Consolas", "Liberation Mono", "Menlo", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 15px rgba(125, 255, 154, 0.2)" },
          "100%": { boxShadow: "0 0 30px rgba(125, 255, 154, 0.5)" },
        }
      }
    },
  },
  plugins: [],
};

export default config;
