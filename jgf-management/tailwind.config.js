
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#1a2b4c",
        silver: "#c0c0c0",
        tiffany: "#0abab5",
        lightbg: "#f9fafb"
      }
    }
  },
  plugins: []
}
