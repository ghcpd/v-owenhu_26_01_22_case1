/********************
 * Tailwind Config  *
 ********************/
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Rajdhani"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        vault: {
          bg: '#0b1021',
          panel: '#11162b',
          accent: '#7c3aed',
          neon: '#22d3ee',
        },
      },
      boxShadow: {
        glow: '0 0 24px rgba(124, 58, 237, 0.35)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
