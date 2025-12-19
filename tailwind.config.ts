import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B0F14",
        surface: "#111827",
        primary: "#38BDF8",
        accent: "#22D3EE",
      },
    },
  },
  plugins: [],
};

export default config;
