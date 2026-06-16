import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#0D0D0D",
        amber: "#FF6B00",
        gold: "#FFB800",
        cream: "#FFF5E4",
        crimson: "#CC1F1F",
        "dark-card": "#161616",
        "dark-border": "#2A2A2A",
      },
      fontFamily: {
        display: ["'Bebas Neue'", "Impact", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      animation: {
        "spin-slow": "spin 20s linear infinite",
        "float": "float 3s ease-in-out infinite",
        "flame": "flame 2s ease-in-out infinite",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
        flame: {
          "0%, 100%": { transform: "scaleY(1) scaleX(1)", opacity: "0.9" },
          "50%": { transform: "scaleY(1.1) scaleX(0.95)", opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255, 107, 0, 0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(255, 107, 0, 0.8)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
