/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#122E7B",
          "blue-dark": "#0B1D52",
          "blue-light": "#1D4ED8",
          red: "#C8102E",
          "red-dark": "#990B21",
          gold: "#F5A623",
          "gold-hover": "#D98E19",
        },
        dark: {
          bg: "#0B0F17",
          surface: "#121824",
          card: "#192233",
          border: "#253147",
        }
      },
      fontFamily: {
        cairo: ["var(--font-cairo)", "sans-serif"],
        tajawal: ["var(--font-tajawal)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
