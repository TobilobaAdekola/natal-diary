/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#D6226C',
          deep: '#9C1B52',
        },
        blush: '#FBE9F1',
        ink: '#33202A',
        muted: '#9B7C89',
        cream: '#FFF9F4',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(214, 34, 108, 0.18)',
      },
    },
  },
  plugins: [],
}
