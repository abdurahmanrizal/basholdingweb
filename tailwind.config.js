module.exports = {
  content: ["./*.html", "./script.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        skybrand: {
          50: "#edf8ff",
          100: "#d9f0ff",
          300: "#8fd1f4",
          600: "#1f84b7",
          900: "#0b3147",
        },
        brass: {
          100: "#f6e8c2",
          400: "#c99b3f",
          600: "#9a6b20",
        },
      },
      boxShadow: {
        soft: "0 24px 70px rgba(15, 68, 99, 0.16)",
      },
    },
  },
  plugins: [],
};
