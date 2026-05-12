import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        kkbg: '#050a06',
        kkbg2: '#07100c',
        kkgreen: '#00ff85',
        kkgold: '#facc15',
        kkcard: 'rgba(11, 19, 13, 0.92)',
        kkcardSoft: 'rgba(17, 29, 21, 0.75)'
      },
      fontFamily: {
        sans: ['Outfit', ...defaultTheme.fontFamily.sans]
      },
      boxShadow: {
        glow: '0 0 45px rgba(0, 255, 133, 0.15)',
        inner: 'inset 0 0 1px rgba(255,255,255,0.1)'
      }
    }
  },
  plugins: []
}
