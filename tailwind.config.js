/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        miro: {
          black: '#0A0A0A',
          dark: '#141414',
          card: '#1A1A1A',
          gold: '#C9A86C',
          'gold-light': '#D4BA85',
          'gold-dark': '#A8894F',
          blue: '#1E3A5F',
          'blue-light': '#2A4D7A',
          white: '#F5F0EB',
          gray: '#8A8A8A',
          'gray-dark': '#2A2A2A',
          success: '#4ADE80',
          warning: '#FACC15',
          error: '#EF4444',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201, 168, 108, 0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(201, 168, 108, 0)' },
        },
      },
    },
  },
  plugins: [],
}
