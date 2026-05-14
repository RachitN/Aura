/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Calm, premium palette
        primary: {
          50: '#f0f0ff',
          100: '#e0e0ff',
          200: '#c7c7fe',
          300: '#a3a3fc',
          400: '#7c7cf8',
          500: '#5b5bf2',
          600: '#4a4ae6',
          700: '#3d3dcc',
          800: '#3333a5',
          900: '#2d2d82',
          950: '#1a1a4e',
        },
        surface: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e8e8ed',
          300: '#d4d4db',
          800: '#1e1e2e',
          900: '#14141f',
          950: '#0f0f1a',
        },
        warm: {
          50: '#fef7f0',
          100: '#fdebd4',
          200: '#fad4a8',
          300: '#f6b471',
          400: '#f19038',
          500: '#ee7613',
          600: '#df5c09',
          700: '#b9450a',
          800: '#933710',
          900: '#773010',
        },
        rose: {
          400: '#fb7185',
          500: '#f43f5e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 20px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 30px rgba(0, 0, 0, 0.06)',
        'elevated': '0 8px 40px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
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
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
};
