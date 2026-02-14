/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        tomato: {
          50: '#fff5f5',
          100: '#ffe3e3',
          200: '#ffc9c9',
          300: '#ffa8a8',
          400: '#ff6b6b',
          500: '#f03e3e',
          600: '#e03131',
          700: '#c92a2a',
          800: '#a61e1e',
          900: '#8c1d1d',
        },
      },
    },
  },
  plugins: [],
};
