/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7fa',
          100: '#eaeef4',
          200: '#d0d9e6',
          300: '#a8b8d0',
          400: '#7a92b5',
          500: '#5a739c',
          600: '#475b82',
          700: '#3a4a6a',
          800: '#334059',
          900: '#2d374d',
          950: '#1e2535',
        },
        accent: {
          500: '#c9a227',
          600: '#a8841f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false, // avoid conflict with MUI
  },
};
