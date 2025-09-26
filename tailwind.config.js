/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      colors: {
        databricks: {
          orange: '#FF3621',
          blue: '#00A1C9',
          dark: '#1B3B47',
        }
      }
    },
  },
  plugins: [],
}