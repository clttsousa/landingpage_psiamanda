/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'], serif: ['"Playfair Display"','ui-serif','Georgia','serif'] },
      colors: {
        brand: {
          primary: '#CA6471',
          deep: '#7A2E3A',
          blush: '#FBCCC1',
          cream: '#FFF7F4',
          ink: '#2E2A28',
          line: 'rgba(202,100,113,0.18)'
        },
        soft: '#FFFDFC'
      },
      boxShadow: { soft: '0 12px 32px rgba(0,0,0,0.08)', glow: '0 14px 40px rgba(202,100,113,0.20)' },
      borderRadius: { '2xl': '1.25rem', '3xl': '1.75rem', '4xl': '2.25rem' }
    },
  },
  plugins: [],
}
