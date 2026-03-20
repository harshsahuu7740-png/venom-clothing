/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        'venom-black': '#0a0a0a',
        'venom-dark': '#111827',
        'venom-gray': '#374151',
        'venom-light': '#f8fafc',
      }
    },
  },
  plugins: [],
}
