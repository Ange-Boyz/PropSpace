/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pine: {
          50: '#eef3f2',
          100: '#d4e0de',
          200: '#a9c2bd',
          300: '#7ba39c',
          400: '#52837b',
          500: '#356760',
          600: '#27514c',
          700: '#1f413d',
          800: '#1a3633',
          900: '#152b29',
        },
        canvas: '#f6f5f2',
        surface: '#ffffff',
        mist: '#eceeec',
        clay: '#2a2b29',
        slateblue: '#6f8fb0',
        sageaccent: '#7d9b86',
        sandaccent: '#bfa07f',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        pill: '999px',
        xl2: '1.25rem',
      },
      boxShadow: {
        soft: '0 18px 50px -20px rgba(21, 43, 41, 0.25)',
        card: '0 12px 32px -18px rgba(21, 43, 41, 0.22)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};
