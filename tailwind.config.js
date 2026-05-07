/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        carbon: '#050505',
        graphite: '#111111',
        ash: '#1A1A1A',
        ember: '#ff8a00',
        saffron: '#ffc247',
        copper: '#c46a1b',
        mint: '#4ade80',
        electric: '#38bdf8',
      },
      boxShadow: {
        glow: '0 0 40px rgba(255, 138, 0, 0.22)',
        'soft-orange': '0 20px 70px rgba(255, 138, 0, 0.14)',
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'orange-radial':
          'radial-gradient(circle at 20% 20%, rgba(255,138,0,0.22), transparent 34%), radial-gradient(circle at 82% 10%, rgba(255,194,71,0.16), transparent 30%), radial-gradient(circle at 70% 85%, rgba(56,189,248,0.10), transparent 24%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.55 },
          '50%': { opacity: 1 },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
