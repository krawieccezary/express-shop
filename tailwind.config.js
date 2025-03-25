/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/views/layouts/admin-layout.liquid", "./src/views/admin/*.liquid"],
  darkMode: 'class',
  theme: {
    extend: {},
    fontFamily: {
      sans: ['Lato', 'sans-serif'],
    },
  },
  plugins: [],
}

