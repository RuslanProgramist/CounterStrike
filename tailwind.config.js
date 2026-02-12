/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cs-orange': '#FF6B00',
        'cs-dark': '#1a1a2e',
        'cs-darker': '#16213e',
        'cs-blue': '#0088ff',
        'cs-red': '#ff3333',
      },
      fontFamily: {
        'game': ['"Rajdhani"', 'sans-serif'],
        'mono': ['"Share Tech Mono"', 'monospace'],
      },
      animation: {
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(255, 107, 0, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(255, 107, 0, 0.8), 0 0 30px rgba(255, 107, 0, 0.6)' },
        },
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        cstheme: {
          "primary": "#FF6B00",
          "secondary": "#0088ff",
          "accent": "#00ff88",
          "neutral": "#1a1a2e",
          "base-100": "#16213e",
          "info": "#0088ff",
          "success": "#00ff88",
          "warning": "#ffaa00",
          "error": "#ff3333",
        },
      },
    ],
  },
}
