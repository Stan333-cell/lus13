/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
      },
      colors: {
        primary: '#ffcc00',
        secondary: '#ffffff',
        background: '#0d0d0d',
        'background-alt': '#161616',
        'background-gradient': '#1c1c1c',
        'text-muted': '#dcdcdc',
        'accent-hover': '#e6b800',
        'dark-overlay': 'rgba(0, 0, 0, 0.6)',
        'dark-card': '#1a1a1a',
        'card-elevated': '#1f1f1f',
        'card-glass': 'rgba(255, 255, 255, 0.05)',
        'gold-gradient': 'linear-gradient(135deg, #ffcc00 0%, #e6b800 100%)',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-gold': 'pulseGold 2s infinite',
        'spotlight': 'spotlight 3s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGold: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.8' },
        },
        spotlight: {
          '0%': { transform: 'scale(1)', opacity: '0.3' },
          '100%': { transform: 'scale(1.1)', opacity: '0.6' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 204, 0, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(255, 204, 0, 0.6)' },
        },
      },
      boxShadow: {
        'gold': '0 4px 20px rgba(255, 204, 0, 0.3)',
        'gold-lg': '0 10px 40px rgba(255, 204, 0, 0.4)',
        'dark': '0 4px 20px rgba(0, 0, 0, 0.5)',
        'elevated': '0 8px 32px rgba(0, 0, 0, 0.6)',
        'glass': '0 8px 32px rgba(255, 255, 255, 0.1)',
        'spotlight': '0 0 100px rgba(255, 204, 0, 0.2)',
      },
      backgroundImage: {
        'carbon-fiber': "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.02\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
      },
    },
  },
  plugins: [],
};