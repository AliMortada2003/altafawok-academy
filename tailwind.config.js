/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Tajawal', 'Cairo', 'system-ui', 'sans-serif'],
        display: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif']
      },
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#dce7ff',
          200: '#b9ceff',
          300: '#8aaeff',
          400: '#5b88ff',
          500: '#3b64ff',
          600: '#2745f0',
          700: '#1f36cf',
          800: '#1d2fa3',
          900: '#1c2d7e',
          950: '#121a4a'
        },
        accent: {
          50: '#fef3ff',
          100: '#fce7ff',
          200: '#f8cfff',
          300: '#f2a7ff',
          400: '#e874ff',
          500: '#c547f0',
          600: '#a42fd1',
          700: '#8526aa',
          800: '#6d228a',
          900: '#5a1f70'
        },
        gold: {
          50: '#fffbea',
          100: '#fff3c4',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706'
        },
        mint: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669'
        },
        ink: {
          50: '#f7f8fb',
          100: '#eef1f7',
          200: '#dbe0ec',
          300: '#bac3d6',
          400: '#8b97b4',
          500: '#64718f',
          600: '#4a5775',
          700: '#39445e',
          800: '#242d45',
          900: '#161c2e',
          950: '#0b0f1c'
        }
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(28, 45, 126, 0.18)',
        glow: '0 0 0 4px rgba(59,100,255,0.18)',
        neon: '0 10px 40px -10px rgba(59,100,255,0.55)',
        card3d: '0 25px 50px -12px rgba(28, 45, 126, 0.25), 0 0 0 1px rgba(255,255,255,0.5) inset',
        glow3d: '0 30px 60px -20px rgba(59,100,255,0.5), 0 18px 36px -18px rgba(197,71,240,0.35)'
      },
      backgroundImage: {
        'grid-light': "radial-gradient(circle at 1px 1px, rgba(23,50,138,0.08) 1px, transparent 0)",
        'hero': "radial-gradient(ellipse at top, rgba(59,100,255,0.15), transparent 60%)",
        'aurora': "conic-gradient(from 180deg at 50% 50%, #3b64ff 0deg, #c547f0 120deg, #10b981 240deg, #3b64ff 360deg)",
        'mesh': "radial-gradient(at 20% 10%, rgba(59,100,255,0.25) 0%, transparent 50%), radial-gradient(at 80% 20%, rgba(197,71,240,0.22) 0%, transparent 50%), radial-gradient(at 50% 90%, rgba(16,185,129,0.18) 0%, transparent 50%)",
        'shine': "linear-gradient(110deg, transparent 40%, rgba(255,255,255,0.55) 50%, transparent 60%)"
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(1.5deg)' }
        },
        'float-slow': {
          '0%,100%': { transform: 'translate3d(0,0,0) rotate(0deg)' },
          '50%': { transform: 'translate3d(-6px,-18px,0) rotate(-2deg)' }
        },
        spin3d: {
          '0%': { transform: 'rotateY(0deg) rotateX(10deg)' },
          '100%': { transform: 'rotateY(360deg) rotateX(10deg)' }
        },
        blob: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(30px,-40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px,20px) scale(0.95)' }
        },
        aurora: {
          '0%,100%': { transform: 'rotate(0deg)' },
          '50%': { transform: 'rotate(180deg)' }
        },
        gradient: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        'pulse-glow': {
          '0%,100%': { boxShadow: '0 0 20px rgba(59,100,255,0.3)' },
          '50%': { boxShadow: '0 0 45px rgba(59,100,255,0.6)' }
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        tilt: {
          '0%,100%': { transform: 'rotate(-1deg)' },
          '50%': { transform: 'rotate(1deg)' }
        }
      },
      animation: {
        shimmer: 'shimmer 2s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        spin3d: 'spin3d 18s linear infinite',
        blob: 'blob 12s ease-in-out infinite',
        aurora: 'aurora 20s linear infinite',
        gradient: 'gradient 8s ease infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease forwards',
        tilt: 'tilt 8s ease-in-out infinite'
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'in-out-back': 'cubic-bezier(0.68, -0.55, 0.27, 1.55)'
      }
    }
  },
  plugins: []
}
