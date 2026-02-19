/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,html}'],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#0891b2', // cyan-600 (accent in light mode)
          dark: '#00f5ff', // neon cyan (accent in dark mode)
        },
        secondary: {
          light: '#334155', // slate-700
          dark: '#94a3b8', // slate-400
        },
        background: {
          light: '#f8fafc', // slate-50
          dark: '#0f0f0f', // premium dark background
        },
        surface: {
          light: '#ffffff', // white
          dark: '#16181d', // deep slate
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'], // global font
      },
    },
  },
  plugins: [],
}
