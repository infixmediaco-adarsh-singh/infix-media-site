/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#07050F',
        'midnight-soft': '#0D0A1A',
        'midnight-card': '#120E22',
        ink: '#B8B3C7',
        'ink-dim': '#8F87AD',
        violet: {
          DEFAULT: '#7C3AED',
          electric: '#7C3AED',
          neon: '#A855F7',
          soft: '#C4B5FD',
        },
        magenta: '#E879F9',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
};
