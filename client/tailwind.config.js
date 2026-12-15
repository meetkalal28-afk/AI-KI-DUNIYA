/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          900: '#0a0a0b',
          950: '#050506',
          1000: '#020203',
        },
        navy: {
          900: '#0f172a',
          950: '#080c14',
        },
        purple: {
          500: '#a855f7',
          600: '#9333ea',
          400: '#c084fc',
          900: '#5b21b6',
        },
        blue: {
          400: '#3b82f6',
          500: '#2563eb',
          600: '#1d4ed8',
          900: '#1e3a8a',
        },
        gold: {
          400: '#fcd34d',
          500: '#fbbf24',
          600: '#d97706',
          900: '#713f12',
        },
        violet: {
          500: '#8b5cf6',
          600: '#7c3aed',
          900: '#5b21b6',
        },
        emerald: {
          500: '#10b981',
          600: '#059669',
        },
        neutral: {
          950: '#0a0a0a',
          900: '#171717',
          800: '#262626',
          700: '#3f3f3f',
          600: '#525252',
          400: '#a3a3a3',
          200: '#e5e5e5',
          100: '#f4f4f5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Outfit', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      backgroundImage: {
        'gradient-obsidian': 'linear-gradient(135deg, #0a0a0b 0%, #0f172a 50%, #0a0a0b 100%)',
        'gradient-luxury': 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0a0a0b 100%)',
        'gradient-gold': 'linear-gradient(135deg, #fbbf24 0%, #d97706 50%, #fcd34d 100%)',
        'gradient-purple-blue': 'linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)',
        'gradient-violet-gold': 'linear-gradient(135deg, #7c3aed 0%, #fbbf24 100%)',
        'gradient-midnight': 'linear-gradient(180deg, #050506 0%, #0a0a0b 50%, #0f172a 100%)',
      },
      boxShadow: {
        'luxury': '0 20px 40px -10px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.05)',
        'luxury-glow': '0 0 40px -10px rgba(168, 85, 247, 0.35)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
        'card': '0 4px 20px -4px rgba(0, 0, 0, 0.4)',
        'hover': '0 12px 40px -8px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(168, 85, 247, 0.2)',
      },
      backdropBlur: {
        xs: '2px',
        '2xl': '24px',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'smooth': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.7s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'blur-in': 'blurIn 0.8s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        blurIn: {
          '0%': { opacity: '0', filter: 'blur(12px)' },
          '100%': { opacity: '1', filter: 'blur(0)' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
      },
    },
  },
  plugins: [],
};