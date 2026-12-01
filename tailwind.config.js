/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dce7f5',
          200: '#bccfe8',
          300: '#8fadd6',
          400: '#5c85be',
          500: '#3a64a6',
          600: '#2c4d88',
          700: '#253e6e',
          800: '#1e2f4d',
          900: '#131b30',
          950: '#0a0f1e'
        }
      }
    },
  },
  plugins: [],
};
