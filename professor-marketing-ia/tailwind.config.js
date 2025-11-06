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
          DEFAULT: '#0f172a', // slate-900
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#2563eb', // blue-600
          foreground: '#ffffff',
        },
        accent: {
          DEFAULT: '#f97316', // orange-500
          foreground: '#ffffff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
