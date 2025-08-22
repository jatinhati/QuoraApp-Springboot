/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        quora: {
          red: '#b92b27',
          'red-dark': '#a02622',
          gray: '#636466',
          'gray-light': '#f1f2f2',
          'gray-border': '#e2e2e2',
        }
      }
    },
  },
  plugins: [],
}