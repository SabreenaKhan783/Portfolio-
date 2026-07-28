import plugin from 'tailwindcss/plugin';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Premium Dark Theme Surfaces
        'surface-dark': '#090d16',
        'surface-dim-dark': '#0b1326',
        'surface-container-dark': '#131b2e',
        'surface-container-high-dark': '#171f33',
        'surface-container-highest-dark': '#222a3d',
        
        // Premium Light Theme Surfaces
        'surface-light': '#f8fafc',
        'surface-dim-light': '#f1f5f9',
        'surface-container-light': '#ffffff',
        'surface-container-high-light': '#e2e8f0',
        'surface-container-highest-light': '#cbd5e1',

        // Brand accents
        primary: {
          DEFAULT: '#7c3aed', // Purple
          light: '#a78bfa',
          dark: '#5b21b6',
        },
        secondary: {
          DEFAULT: '#0ea5e9', // Cyan
          light: '#38bdf8',
          dark: '#0369a1',
        },
        accent: {
          DEFAULT: '#2563eb', // Blue
          light: '#60a5fa',
          dark: '#1d4ed8',
        }
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'squircle': '1rem',
        'squircle-lg': '1.5rem',
      },
      animation: {
        'pulse-slow': 'pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float-slow 20s infinite alternate ease-in-out',
        'float-medium': 'float-medium 6s ease-in-out infinite',
      },
      keyframes: {
        'pulse-slow': {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '50%': { opacity: '0.8', filter: 'brightness(1.15)' },
        },
        'float-slow': {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(40px, -20px) scale(1.08)' },
          '100%': { transform: 'translate(-15px, 30px) scale(0.95)' },
        },
        'float-medium': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        }
      }
    },
  },
  plugins: [
    plugin(function({ addVariant }) {
      addVariant('light', '.light &');
    })
  ],
}
