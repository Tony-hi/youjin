/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E53935',
        'primary-hover': '#C62828',
        'primary-light': '#FFEBEE',
        'bg-white': '#FFFFFF',
        'bg-gray': '#F5F5F5',
        'text-black': '#1A1A1A',
        'text-gray': '#9E9E9E',
        'border-gray': '#E0E0E0'
      },
      borderRadius: {
        'pill': '9999px',
        'card': '12px',
        'input': '12px'
      },
      boxShadow: {
        'card': '0 2px 10px rgba(0,0,0,0.05)'
      },
      transitionDuration: {
        'fast': '200ms',
        'normal': '300ms'
      }
    },
  },
  plugins: [],
}
