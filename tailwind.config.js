/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#35006F',
          primaryDark: '#24004D',
          lilac: '#B8A2C8',
          veil: 'rgba(172, 142, 200, 0.24)',
          accent: '#F000D8',
          ink: '#3D3150',
          muted: '#544765',
          paper: '#E2D5EE',
          card: '#FBF7FE',
          border: '#D3C2E2',
          secondary: '#F8F3FC',
          surface: '#E2D5EE',
          primarySoft: '#EADDF4',
          accentSoft: '#F6E4F4',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 52px -32px rgba(38, 0, 82, 0.6)',
        card: '0 14px 32px -24px rgba(38, 0, 82, 0.55)',
        glow: '0 0 34px -14px rgba(240, 0, 216, 0.35)',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
