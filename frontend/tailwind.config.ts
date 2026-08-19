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
        primary: {
          DEFAULT: "#6366f1",
          dark: "#4f46e5",
        },
        secondary: "#06b6d4",
        accent: "#f97316",
        dark: "#0f172a",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      animation: {
        gradient: "gradient 15s ease infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s alternate infinite",
        "typing-dot": "typing-dot 1.4s infinite ease-in-out both",
        "chat-entry": "chatEntry 0.3s ease-out",
        "border-glowing": "border-glowing 2s linear infinite",
        "gradient-text": "gradient-text 5s ease infinite",
        "neon-flicker": "neon-flicker 2s infinite alternate",
        floating: "floating 3s ease-in-out infinite",
      },
      keyframes: {
        gradient: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(10deg)" },
        },
        "pulse-glow": {
          "0%": {
            boxShadow:
              "0 0 0 4px rgba(255,255,255,0.1), 0 0 20px 5px rgba(99,102,241,0.5), 0 0 40px 10px rgba(6,182,212,0.3)",
          },
          "100%": {
            boxShadow:
              "0 0 0 4px rgba(255,255,255,0.15), 0 0 25px 8px rgba(99,102,241,0.6), 0 0 50px 15px rgba(6,182,212,0.4)",
          },
        },
        "typing-dot": {
          "0%, 80%, 100%": { transform: "scale(0.8)", opacity: "0.5" },
          "40%": { transform: "scale(1)", opacity: "1" },
        },
        chatEntry: {
          "0%": { transform: "translateY(20px) scale(0.9)", opacity: "0" },
          "100%": { transform: "translateY(0) scale(1)", opacity: "1" },
        },
        "border-glowing": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "gradient-text": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "neon-flicker": {
          "0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%": {
            textShadow:
              "0 0 5px #fff, 0 0 10px #fff, 0 0 15px #06b6d4, 0 0 20px #06b6d4, 0 0 25px #06b6d4",
          },
          "20%, 24%, 55%": { textShadow: "none" },
        },
        floating: {
          "0%": { transform: "translate(0, 0px)" },
          "50%": { transform: "translate(0, -15px)" },
          "100%": { transform: "translate(0, 0px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
