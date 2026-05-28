/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'pink-bg': '#FFE8EF',
        'pink-card': '#FFFFFF',
        'pink-deep': '#D4145A',
        'pink-hot': '#FF4D88',
        'pink-light': '#FFB6C1',
        'pink-border': '#F7C5D4',
        'pink-muted': '#F9D0DE',
        ishaaq: '#C4344E',
        taslima: '#FF4D88',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 16px rgba(212, 20, 90, 0.08)',
        'card-hover': '0 4px 24px rgba(212, 20, 90, 0.14)',
      },
      animation: {
        'pop': 'pop 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
      },
      keyframes: {
        pop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.18)' },
          '100%': { transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-5deg)' },
          '50%': { transform: 'translateY(-12px) rotate(5deg)' },
        },
      },
    },
  },
  plugins: [],
};
