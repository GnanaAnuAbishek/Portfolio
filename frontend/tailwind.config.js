/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#101010',
        panel: '#1b1b1b',
        lilac: '#a78bfa',
        lime: '#a3ff4f',
      },
    },
  },
  plugins: [],
}
