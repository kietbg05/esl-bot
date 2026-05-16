import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#18202f",
        moss: "#4e6f5d",
        coral: "#d86f56",
        sky: "#4f7cac",
        paper: "#f8f6f0"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(24, 32, 47, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
