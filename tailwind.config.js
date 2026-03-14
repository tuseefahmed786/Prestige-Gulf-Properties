/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: '#0d0d0d',
          sand: '#f2eee8',
          gold: '#c3a25e',
          goldSoft: '#d1b77e',
          slate: '#232323',
          mist: '#f7f4ee',
          ivory: '#f8f6f0'
        }
      },
      fontFamily: {
        display: ['\"Playfair Display\"', 'serif'],
        body: ['\"Montserrat\"', 'sans-serif']
      },
      boxShadow: {
        luxe: '0 20px 80px rgba(0, 0, 0, 0.22)'
      },
      keyframes: {
        rise: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        }
      },
      animation: {
        rise: 'rise 0.8s ease-out both'
      },
      backgroundImage: {
        'mesh-light': 'radial-gradient(circle at 12% 12%, rgba(195,162,94,0.24), transparent 34%), radial-gradient(circle at 90% 20%, rgba(13,13,13,0.12), transparent 38%), linear-gradient(180deg, #fbf8f1 0%, #f3eee2 100%)',
        'mesh-dark': 'radial-gradient(circle at 20% 10%, rgba(195,162,94,0.3), transparent 35%), linear-gradient(145deg, #0b0b0b 0%, #141414 58%, #1f1f1f 100%)'
      }
    }
  },
  plugins: []
};
