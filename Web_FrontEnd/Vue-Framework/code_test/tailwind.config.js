export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 12px 30px rgba(15, 23, 42, 0.08)'
      },
      colors: {
        primary: '#2563eb',
        surface: '#f8fafc'
      }
    }
  },
  plugins: []
}
