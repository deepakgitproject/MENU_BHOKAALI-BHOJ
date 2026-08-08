/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fffcf7',
          100: '#fef7e9',
          200: '#fbe9cb',
          300: '#f7d39f',
          400: '#f0aa4d',
          500: '#e78519',
          600: '#d56810',
          700: '#b14b10',
          800: '#8e3c14',
          900: '#733314',
          950: '#3e1707',
        },
        warmbg: '#FAF7F2',
        cardbg: '#FFFFFF',
        accent: '#C2410C',
        accentDark: '#9A3412',
        charcoal: '#1C1917',
        subtext: '#78716C',
        cream: '#F5EFE6',
        veg: '#16A34A',
        nonveg: '#DC2626',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(28, 25, 23, 0.05)',
        'card': '0 2px 10px rgba(0, 0, 0, 0.04), 0 10px 25px -5px rgba(0, 0, 0, 0.05)',
        'floating': '0 10px 30px -5px rgba(0, 0, 0, 0.2)',
      }
    },
  },
  plugins: [],
}
