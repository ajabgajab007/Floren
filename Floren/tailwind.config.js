/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F2F6F3',
          100: '#E2ECE5',
          200: '#C5D9CB',
          300: '#9BBBA6',
          400: '#6B9479',
          500: '#426F53',
          600: '#2D5A43',
          700: '#234935',
          800: '#1B3B2B',
          900: '#132A1E',
          950: '#0C1C14',
        },
        sage: {
          50: '#F5F7F5',
          100: '#E8EEEA',
          200: '#D4E0D8',
          300: '#B5C9BC',
          400: '#8FA999',
          500: '#5F7A6B',
          600: '#4B6255',
        },
        ivory: {
          50: '#FDFCF9',
          100: '#F7F5F0',
          200: '#EFEBE2',
          300: '#E2DDD1',
          400: '#CEC7B8',
        },
        petal: {
          50: '#FAF4F3',
          100: '#F4E7E5',
          200: '#E6CAC6',
          300: '#CFA39D',
          400: '#B87F77',
          500: '#A4645B',
        },
        charcoal: {
          900: '#1F2421',
          700: '#3E4641',
          500: '#5F6963',
          400: '#7D8781',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(27, 59, 43, 0.05), 0 1px 2px rgba(27, 59, 43, 0.03)',
        'card-hover': '0 10px 26px -6px rgba(27, 59, 43, 0.10), 0 4px 10px -4px rgba(27, 59, 43, 0.06)',
        elevated: '0 14px 36px -10px rgba(27, 59, 43, 0.14)',
      },
    },
  },
  plugins: [],
}
