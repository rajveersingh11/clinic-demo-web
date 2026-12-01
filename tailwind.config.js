/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'forest-950': '#071d16',
        'forest-900': '#0e3b2e',
        'forest-800': '#174d38',
        'emerald-600': '#2e7d5b',
        'mint-400': '#5ebe97',
        'mint-100': '#d6f7e8',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '16px',
        panel: '24px',
      },
      boxShadow: {
        clinic: '0 18px 50px rgba(14, 59, 46, .09)',
      },
    },
  },
  plugins: [],
}
