/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,html}"],
  theme: {
    extend: {
      colors: {
  primary: {
    light: "#3b82f6",   // blue-500 (main accent in light mode)
    dark: "#2563eb",    // blue-600 (main accent in dark mode)
  },
  secondary: {
    light: "#0ea5e9",   // sky-500 (secondary accent in light mode)
    dark: "#0284c7",    // sky-600 (secondary accent in dark mode)
  },
  background: {
    light: "#f9fafb",   // gray-50 (soft white background)
    dark: "#111827",    // gray-900 (dark background)
  },
  surface: {
    light: "#ffffff",   // white (cards/sections in light mode)
    dark: "#1f2937",    // slate-800 (cards/sections in dark mode)
  },
},

      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"], // global font
      },
    },
  },
  plugins: [],
};
