import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        narafet: {
          black: "#000000",
          terracotta: "#C17B5E",
          kraft: "#D4B896",
          egg: "#F8F6F3",
          gray: "#E8E6E3"
        }
      },
      boxShadow: {
        "soft": "0 12px 30px rgba(0,0,0,0.08)"
      },
      borderRadius: {
        "xl": "1rem"
      }
    }
  },
  plugins: []
};

export default config;

