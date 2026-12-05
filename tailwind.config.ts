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
        sky: {
          primary: "#00C8FF",
          accent: "#5CDBFF",
          soft: "#8CE5FF",
          card: "#B8EFFF",
          bg: "#E3F8FF",
        },
        navy: "#0B3A53",
        sunflower: {
          petal: "#FFC93C",
          center: "#7A4A1E",
          leaf: "#3FA34D",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        script: ["var(--font-dancing)", "cursive"],
      },
      boxShadow: {
        glass: "0 12px 36px -8px rgba(11, 58, 83, 0.14)",
        glow: "0 0 32px rgba(0, 200, 255, 0.35)",
        sun: "0 0 42px rgba(255, 201, 60, 0.48)",
      },
      animation: {
        "float-slow": "floatSlow 5s ease-in-out infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
