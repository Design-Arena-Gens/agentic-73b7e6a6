import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0b0f14',
        panel: '#0f151d',
        accent: {
          500: '#2ed1ff',
          600: '#14b8ff',
          700: '#0ea5e9',
        },
        rarity: {
          consumer: '#9aa4b2',
          milspec: '#4b7bec',
          restricted: '#7b61ff',
          classified: '#d946ef',
          covert: '#ef4444',
          exceedingly: '#f59e0b'
        }
      },
      boxShadow: {
        glow: '0 0 40px rgba(20, 184, 255, 0.25)',
        innerGlow: 'inset 0 0 40px rgba(20, 184, 255, 0.08)'
      },
      animation: {
        shine: 'shine 1.5s linear infinite',
      },
      keyframes: {
        shine: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
} satisfies Config
