/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': {
          'bg': '#04040d',
          'bg2': '#080818',
          'bg3': '#0c0c22',
          'panel': '#0d0d20',
          'border': '#1a1a40',
          'accent': '#ff2d55',
          'accent2': '#ff6b35',
          'gold': '#ffd60a',
          'cyan': '#00f5ff',
          'purple': '#bf5fff',
          'green': '#00ff88',
          'blue': '#4488ff',
          'text': '#e0e0ff',
          'muted': '#6666aa',
        }
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'sans-serif'],
        'rajdhani': ['Rajdhani', 'sans-serif'],
        'exo': ['Exo 2', 'sans-serif'],
      },
      animation: {
        'blink': 'blink 1.4s infinite',
        'pulse-timer': 'pulse-timer 0.5s infinite',
        'enrage-pulse': 'enrage-pulse 0.4s infinite',
        'danger-pulse': 'danger-pulse 0.6s infinite',
        'combo-pop': 'combo-pop 0.3s ease',
        'float-up': 'float-up 0.9s ease-out forwards',
        'ult-text-show': 'ult-text-show 2s forwards',
        'ult-fade': 'ult-fade 0.5s forwards',
        'alert-shake': 'alert-shake 0.5s',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' }
        },
        'pulse-timer': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' }
        },
        'enrage-pulse': {
          '0%, 100%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(1.5)' }
        },
        'danger-pulse': {
          '0%, 100%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(1.4)' }
        },
        'combo-pop': {
          '0%': { transform: 'scale(0.5)' },
          '100%': { transform: 'scale(1)' }
        },
        'float-up': {
          '0%': { opacity: '1', transform: 'translateY(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateY(-80px) scale(1.3)' }
        },
        'ult-text-show': {
          '0%': { opacity: '0', transform: 'scale(0.3) rotate(-10deg)' },
          '20%': { opacity: '1', transform: 'scale(1.2) rotate(2deg)' },
          '40%': { opacity: '1', transform: 'scale(1) rotate(0deg)' },
          '80%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(1.1)' }
        },
        'ult-fade': {
          '0%': { backgroundColor: 'rgba(0,0,0,0)' },
          '30%': { backgroundColor: 'rgba(0,0,0,0.85)' },
          '100%': { backgroundColor: 'rgba(0,0,0,0)' }
        },
        'alert-shake': {
          '0%, 100%': { transform: 'translateX(-50%)' },
          '25%': { transform: 'translateX(calc(-50% - 5px))' },
          '75%': { transform: 'translateX(calc(-50% + 5px))' }
        }
      }
    },
  },
  plugins: [],
}
