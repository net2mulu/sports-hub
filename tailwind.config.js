/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        'sh-bg': '#181921',
        'sh-panel': '#1D1E2B',
        'sh-panel-soft': '#232432',
        'sh-border': '#252633',
        'sh-border-soft': '#2F3040',
        'sh-accent': '#19f29c',
        'sh-accent-soft': '#123f33',
        'sh-accent-red': '#ff4365',
        'sh-accent-yellow': '#ffcf4a',
        'sh-muted': '#7a82a6',
        'sh-text': '#f5f7ff',
        'sh-text-soft': '#a3aed0',
        'sh-header': '#5f2df5',
      },
      boxShadow: {
        'sh-card': '0 16px 40px rgba(0, 0, 0, 0.65)',
      },
      borderRadius: {
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}

