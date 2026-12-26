/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        sand: '#F1EBE1',
        ocean: '#0D3B66',
        'ocean-light': '#134A7E',
        slate: '#3A5A78',
        teal: '#00A896',
        'teal-dark': '#008F7F',
        mint: '#2EC4B6',
        gold: '#F4B400',
        ember: '#F27D16',
        line: '#DCE6EE',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Thai"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(13, 59, 102, 0.14)',
        'soft-lg': '0 22px 48px -16px rgba(13, 59, 102, 0.22)',
      },
    },
  },
  plugins: [],
};
