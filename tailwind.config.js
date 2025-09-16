/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(150 70% 45%)',
        accent: 'hsl(40 90% 60%)',
        surface: 'hsl(0 0% 100%)',
        bg: 'hsl(0 0% 98%)',
        textPrimary: 'hsl(220 10% 15%)',
        textSecondary: 'hsl(220 10% 35%)',
      },
      borderRadius: {
        'xl': '16px',
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'sm': '0 1px 2px hsla(0, 0%, 0%, 0.05)',
        'md': '0 4px 8px hsla(0, 0%, 0%, 0.08)',
        'lg': '0 12px 24px hsla(0, 0%, 0%, 0.10)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}