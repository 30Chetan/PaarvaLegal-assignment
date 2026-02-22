import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          bg: "#F5F7FA",        // The overall extremely light blue/grey background
          heading: "#707A99",   // "A single platform to" text
          headingBold: "#636F9D", // "manage" and "legal work" text
          paragraph: "#3B4AE8", // The bright blue paragraph text
          accentBlue: "#2541FF",  // The solid blue Billing pill
          accentOrange: "#E17B27", // The solid orange Matters pill
          accentDark: "#2F253C",   // The dark Tasks/Documents pill
          accentPurple: "#A8AEE0"  // The light purple Portal pillow
        },
        portal: {
          orange: "#F97316",
          blue: "#3B82F6",
          dark: "#1E293B",
          light: "#F8FAFC",
        },
      },
      animation: {
        "float-slow": "float 8s ease-in-out infinite",
        "float-medium": "float-reverse 6s ease-in-out infinite",
        "float-fast": "float-organic 5s ease-in-out infinite",
        "float-delayed": "float 7s ease-in-out 2s infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "blob-spin": "spin-slow 20s linear infinite",
        "blob-bounce": "blob-bounce 15s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-15px) rotate(1deg)" },
        },
        "float-reverse": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(15px) rotate(-1deg)" },
        },
        "float-organic": {
          "0%, 100%": { transform: "translate(0px, 0px) rotate(0deg)" },
          "33%": { transform: "translate(10px, -15px) rotate(1deg)" },
          "66%": { transform: "translate(-5px, 10px) rotate(-1deg)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "blob-bounce": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
        }
      },
    },
  },
  plugins: [],
};
export default config;
