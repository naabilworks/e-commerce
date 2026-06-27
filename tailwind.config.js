/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#fafafa',
        foreground: '#171717',
        muted: '#737373',
        border: '#e5e5e5',
        card: '#ffffff',
        primary: {
          DEFAULT: '#171717',
          hover: '#000000',
          foreground: '#ffffff',
        },
        accent: {
          DEFAULT: '#059669',
          muted: '#ecfdf5',
        },
        danger: '#ef4444',
      },
      borderRadius: {
        sm: '0.5rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
        full: '9999px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}