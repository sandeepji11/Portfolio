/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bmw: {
          midnight: '#05080D',
          navy: '#0B1625',
          darkslate: '#0d1a2d',
          blue: '#1769AA',
          cyan: '#00A3E0',
          ice: '#8FC9F5',
          white: '#F4F7FA',
          grey: '#8793A3',
          silver: '#C5D1DE',
          darkblue: '#00205B',
          glow: 'rgba(23, 105, 170, 0.35)',
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Inter"', 'sans-serif'],
        condensed: ['"Bebas Neue"', '"Space Grotesk"', 'sans-serif'],
        syne: ['"Syne"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'carbon': 'radial-gradient(circle at 50% 50%, rgba(23, 105, 170, 0.08) 0%, rgba(5, 8, 13, 0) 70%)',
        'bmw-stripes': 'linear-gradient(90deg, #00A3E0 0%, #1769AA 50%, #8FC9F5 100%)',
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'marquee-reverse': 'marqueeReverse 25s linear infinite',
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-flow': 'glowFlow 8s ease infinite',
        'laser-sweep': 'laserSweep 4s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        glowFlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        laserSweep: {
          '0%, 100%': { transform: 'translateX(-100%)' },
          '50%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
