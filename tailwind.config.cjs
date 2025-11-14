/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#307fc1",
        primaryDark: "#26669a",
        accent: "#FFB951",
      },
    },
  },
  plugins: [],
};