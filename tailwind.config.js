/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(215, 20%, 95%)',
        accent: 'hsl(160, 70%, 40%)',
        primary: 'hsl(220, 50%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
        dark: {
          bg: 'hsl(220, 15%, 8%)',
          surface: 'hsl(220, 15%, 12%)',
          border: 'hsl(220, 15%, 20%)',
          text: 'hsl(220, 15%, 85%)',
          muted: 'hsl(220, 15%, 60%)'
        }
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px'
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px'
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.08)'
      }
    },
  },
  plugins: [],
}