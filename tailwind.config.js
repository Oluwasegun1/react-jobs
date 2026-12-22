/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      gridTemplateColumns: {
        "70/30": "minmax(0, 2fr) minmax(280px, 1fr)",
      },
    },
  },
  plugins: [],
};
