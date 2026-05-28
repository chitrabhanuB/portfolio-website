/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 15px 45px rgba(95, 148, 255, 0.18)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(96, 165, 250, 0.18), transparent 38%), radial-gradient(circle at 20% 20%, rgba(167, 139, 250, 0.12), transparent 24%), linear-gradient(180deg, #020617 0%, #051022 100%)',
      },
      colors: {
        surface: '#0b1120',
        surface2: '#121b2f',
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};
