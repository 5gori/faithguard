/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        faith: {
          gold: '#C9A227',
          deep: '#0E1116',
          navy: '#1A2332',
          cream: '#F5F0E6',
          warm: '#2A2416',
          soft: '#E8DCC8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'serif'],
      },
    },
  },
  plugins: [],
};
