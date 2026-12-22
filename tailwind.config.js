/** @type {import('tailwindcss').Config} */
export default {
  // Indique à Tailwind quels fichiers analyser pour générer le CSS
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Active la gestion du mode sombre/clair via la classe CSS 'dark'
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
