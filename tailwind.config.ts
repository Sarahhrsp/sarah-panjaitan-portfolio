import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0D12",
          soft: "#1A1D24",
        },
        paper: {
          DEFAULT: "#FFFFFF",
          soft: "#F7F8FA",
          mist: "#F1F3F6",
        },
        slate: {
          50: "#F7F8FA",
          100: "#EEF0F3",
          200: "#E4E7EC",
          300: "#CDD2DB",
          400: "#9BA3B0",
          500: "#6B7280",
          600: "#4B5261",
          700: "#343B47",
          800: "#20242C",
          900: "#0B0D12",
        },
        accent: {
          50: "#EEF4FF",
          100: "#DCE9FF",
          200: "#B7D2FF",
          300: "#8AB4FF",
          400: "#5A8FFF",
          500: "#2F6FEE",
          600: "#1F56C9",
          700: "#1A459E",
          800: "#173A80",
          900: "#152F65",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "Inter",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "SF Mono",
          "ui-monospace",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 7vw, 6.5rem)", { lineHeight: "0.98", letterSpacing: "-0.035em", fontWeight: "600" }],
        "display-lg": ["clamp(2.25rem, 5vw, 4.25rem)", { lineHeight: "1.02", letterSpacing: "-0.03em", fontWeight: "600" }],
        "display-md": ["clamp(1.75rem, 3.2vw, 2.75rem)", { lineHeight: "1.08", letterSpacing: "-0.025em", fontWeight: "600" }],
        "display-sm": ["clamp(1.375rem, 2vw, 1.75rem)", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "600" }],
      },
      maxWidth: {
        content: "1180px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,13,18,0.04), 0 8px 24px -8px rgba(11,13,18,0.08)",
        "card-hover": "0 2px 4px rgba(11,13,18,0.05), 0 20px 40px -12px rgba(11,13,18,0.14)",
        glow: "0 0 0 1px rgba(47,111,238,0.12), 0 8px 32px -8px rgba(47,111,238,0.28)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(11,13,18,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,13,18,0.035) 1px, transparent 1px)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        "draw-line": "drawLine 1.8s cubic-bezier(0.65,0,0.35,1) forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drawLine: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
