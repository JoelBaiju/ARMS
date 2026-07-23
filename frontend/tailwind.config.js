/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./features/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F172A",
          accent: "#6366F1",
          emerald: "#10B981",
          amber: "#F59E0B",
          rose: "#F43F5E",
        },
        surface: "#FFFFFF",
        base: "#F8FAFC",
        dark: "#090D16",
      },
      borderRadius: {
        card: "24px",
        button: "16px",
        chip: "12px",
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(15, 23, 42, 0.08)",
        glow: "0 0 25px -5px rgba(99, 102, 241, 0.25)",
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.07)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

module.exports = config;

