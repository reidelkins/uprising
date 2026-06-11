/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#EC5526",
        "brand-dark": "#D6481C",
        ink: "#14110F",
        cream: "#FAF7F3",
        line: "#ece7e1",
        muted: "#56504a",
        faint: "#8a847d",
        stripe: "#635BFF",
      },
      fontFamily: {
        display: ["var(--font-archivo)", "system-ui", "sans-serif"],
        sans: ["var(--font-barlow)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1240px",
      },
    },
  },
  plugins: [],
};
