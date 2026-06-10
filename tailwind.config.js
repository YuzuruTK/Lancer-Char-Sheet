export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        bg: '#0a0c0f',
        card: '#12161b',
        border: '#1e2530',
        accent: '#c1440e',
        tech: '#4fc3f7',
        muted: '#6b7280',
      }
    }
  },
  plugins: []
}
