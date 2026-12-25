/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Values live in src/index.css so light and dark mode share one set of class names.
      colors: {
        pine: 'var(--pine)',
        onpine: 'var(--on-pine)',
        paper: 'var(--paper)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        mist: 'var(--mist)',
        rule: 'var(--rule)',
        link: 'var(--link)',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
