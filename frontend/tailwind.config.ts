import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: "#060d1d",
        "navy-deep": "#040915",
        "navy-light": "#0c1830",
        "navy-lighter": "#101f3d",
        "navy-border": "#1e3050",
        "slate-body": "#8b98b8",
        "slate-light": "#a9b4d0",
        "slate-lightest": "#d2dcf5",
        mint: "#64ffda",
        aqua: "#22d3ee",
        iris: "#8b7cf6",
        "mint-dim": "rgba(100,255,218,0.1)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "Calibri", "-apple-system", "sans-serif"],
        mono: ["SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        "glow-mint": "0 0 24px -6px rgba(100,255,218,0.35)",
        "glow-aqua": "0 0 32px -8px rgba(34,211,238,0.30)",
        "glow-iris": "0 0 36px -10px rgba(139,124,246,0.35)",
        card: "0 14px 38px -18px rgba(2,8,23,0.85)",
      },
      backgroundImage: {
        "aurora-radial":
          "radial-gradient(ellipse 80% 55% at 70% -12%, rgba(100,255,218,0.13), transparent 60%), radial-gradient(ellipse 65% 45% at 12% 8%, rgba(139,124,246,0.11), transparent 62%), radial-gradient(ellipse 55% 40% at 85% 45%, rgba(34,211,238,0.07), transparent 60%)",
        "text-aurora": "linear-gradient(100deg, #d2dcf5 8%, #64ffda 42%, #22d3ee 66%, #8b7cf6 92%)",
      },
      animation: {
        "typing-dot": "typing-dot 1.4s infinite ease-in-out both",
        "chat-entry": "chatEntry 0.3s ease-out",
        "pulse-ring": "pulseRing 2.6s cubic-bezier(0.4,0,0.6,1) infinite",
        float: "float 7s ease-in-out infinite",
      },
      keyframes: {
        "typing-dot": {
          "0%, 80%, 100%": { transform: "scale(0.8)", opacity: "0.5" },
          "40%": { transform: "scale(1)", opacity: "1" },
        },
        chatEntry: {
          "0%": { transform: "translateY(20px) scale(0.98)", opacity: "0" },
          "100%": { transform: "translateY(0) scale(1)", opacity: "1" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.55" },
          "75%, 100%": { transform: "scale(1.9)", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-9px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
