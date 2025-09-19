// tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'radson-red': '#c81e24', // Vermelho principal da marca RADSON
        'radson-dark': '#2d2d2d', // Cinza escuro para textos
        'radson-gray': '#6c757d', // Cinza médio para textos secundários
        'radson-light-gray': '#f8f9fa', // Cinza claro para fundos de seção
      },
      fontFamily: {
        // Poppins é uma fonte moderna e profissional que combina bem com a marca
        'sans': ['Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}