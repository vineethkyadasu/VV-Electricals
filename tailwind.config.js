/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#EE2A24', // Bright Red from logo
          dark: '#A10F12',    // Darker Red from logo symbol
        },
        dark: '#1A1A1B',      // Black from logo text
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
} 
