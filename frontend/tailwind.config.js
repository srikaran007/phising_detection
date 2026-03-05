/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: "#020617",
          darker: "#020617",
          card: "#0f172a",
          cardHover: "#1e293b",
          text: "#e2e8f0",
          accent: "#00f0ff",
          accentDark: "#00c8d6",
          muted: "#64748b"
        }
      }
    },
  },
  plugins: [],
}