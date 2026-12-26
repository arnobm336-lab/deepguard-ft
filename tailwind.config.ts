import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: { 950: "#070b17", 900: "#0b1224", 800: "#111a33", 700: "#1a2547" } },
      boxShadow: { glow: "0 10px 40px -12px rgba(34,211,238,0.25)" },
    },
  },
  plugins: [],
};
export default config;
