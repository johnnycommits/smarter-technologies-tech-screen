/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Design tokens extracted from Figma
        canvas: '#f5f5f5',
        card: '#ffffff',
        border: '#e5e5e5',
        foreground: '#0a0a0a',
        'muted-foreground': '#737373',
        secondary: '#f5f5f5',
        'secondary-foreground': '#171717',
        primary: '#171717',
        'primary-foreground': '#fafafa',
        // Connection line accent — the purple/magenta from the screenshot
        accent: '#a855f7',
        'accent-dark': '#9333ea',
      },
      borderRadius: {
        node: '14px',
      },
      boxShadow: {
        // Exact Figma shadow/sm tokens
        node: '0px 1px 3px 0px rgba(0,0,0,0.10), 0px 1px 2px -1px rgba(0,0,0,0.10)',
        // Header button shadow/xs
        btn: '0px 1px 2px 0px rgba(0,0,0,0.05)',
      },
    },
  },
  plugins: [],
}
