import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#faf5ff",
          100: "#f3e8ff",
          200: "#e9d5ff",
          300: "#d8b4fe",
          400: "#c084fc",
          500: "#a855f7",
          600: "#9333ea",
          700: "#7e22ce",
          800: "#6b21a8",
          900: "#581c87",
          950: "#3b0764",
        },
        navy: {
          50: "#f0f2fa",
          100: "#dde1f2",
          200: "#b8c0e3",
          300: "#8d99cd",
          400: "#5f6eaf",
          500: "#414d8a",
          600: "#2f3970",
          700: "#232a58",
          800: "#171c3d",
          900: "#0d1024",
          950: "#07081a",
        },
        gold: {
          50: "#fdf9ec",
          100: "#faf0c8",
          200: "#f3dd8d",
          300: "#ecc753",
          400: "#e4b32c",
          500: "#d19a1c",
          600: "#b17c17",
          700: "#8c5f17",
          800: "#734d19",
          900: "#63421a",
        },
      },
      backgroundImage: {
        "purple-gradient": "linear-gradient(135deg, #7e22ce 0%, #a855f7 50%, #c084fc 100%)",
        "premium-dark": "linear-gradient(160deg, #07081a 0%, #171c3d 45%, #2f3970 100%)",
        "gold-line": "linear-gradient(90deg, transparent 0%, #e4b32c 50%, transparent 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
