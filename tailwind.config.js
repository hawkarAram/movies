/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        anime: {
          primary: '#FF6B6B',
          secondary: '#4ECDC4',
          accent: '#45B7D1',
          dark: '#2C3E50',
          light: '#ECF0F1'
        }
      },
      fontFamily: {
        'anime': ['Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
