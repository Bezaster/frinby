/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#7C3AED',
          magenta: '#DB2777',
          orange: '#F97316',
          blue: '#2563EB',
          green: '#10B981'
        }
      },
      boxShadow: {
        glow: '0 0 30px rgba(124, 58, 237, 0.35)'
      }
    }
  },
  plugins: []
};
