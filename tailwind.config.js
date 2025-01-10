/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./products.html",
    "./checkout.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        jost: ['"Jost"', "sans-serif"],
        abril: ['"Abril Fatface"', "serif"],
      },
      colors: {
        customDark: "#333031",
      },
    },
  },
  plugins: [],
};
