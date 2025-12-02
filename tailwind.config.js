/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'craft-paper': '#FFFDF5', // Um branco amarelado tipo papel antigo
        'craft-pink': '#E89F9F',  // Rosa antigo (carinho)
        'craft-brown': '#8D6E63', // Marrom suave (terra/café)
        'craft-dark': '#4E342E',  // Marrom escuro para texto
        'craft-green': '#A3B18A', // Verde folha seca
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
        hand: ['"Dancing Script"', 'cursive'], // Nova fonte manuscrita
      },
      backgroundImage: {
        'paper-texture': "url('https://www.transparenttextures.com/patterns/cream-paper.png')", // Textura sutil
      }
    },
  },
  plugins: [],
}