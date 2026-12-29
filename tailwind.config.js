/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: '#0B1626',
          soft: '#122238',
          card: '#182C46',
        },
        navy: {
          DEFAULT: '#0F294A',
          light: '#1B3F6E',
          dark: '#091A30',
        },
        gold: {
          DEFAULT: '#F2B705',
          hover: '#D9A304',
          soft: '#FEF7E0',
        },
        horizon: {
          DEFAULT: '#B8D4E8',
          soft: '#EEF5FA',
        },
        alabaster: '#FAF9F5',
      },
      fontFamily: {
        serif: ['Merriweather', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.25s ease-out',
      },
    },
  },
  plugins: [],
};
