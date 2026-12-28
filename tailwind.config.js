/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        blue: {
          50: '#f3f1ff',
          100: '#e6e2ff',
          200: '#ccc4ff',
          300: '#ab9cff',
          400: '#9f8cff',
          500: '#8065ff',
          600: '#6d5dfc',
          700: '#5947df',
          800: '#493bb7',
          900: '#3c3391',
          950: '#241b53',
        },
        accent: {
          DEFAULT: '#07803d',
          dark: '#39ff88',
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
          },
        },
      },
    },
  },
  plugins: [],
}
