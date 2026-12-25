/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#141414', soft: '#232323', muted: '#5c5c5c' },
        gold: {
          50: '#fbf6e9', 100: '#f4e8c6', 200: '#ecd596', 300: '#e0be63',
          400: '#d2a542', 500: '#c0902f', 600: '#a2761f', 700: '#7e5a18',
        },
        paper: '#faf9f6',
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['"Public Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
