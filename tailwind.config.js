/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ayurveda: {
          terracotta: '#C1682A',
          'terracotta-dark': '#9A501E',
          'terracotta-light': '#D9844A',
          green: '#4A5D3A',
          'green-dark': '#354329',
          'green-light': '#657D50',
          ivory: '#FAF3E7',
          cream: '#F4E7D3',
          card: '#FFFBF5',
          saffron: '#D9A441',
          'saffron-light': '#F5C86C',
          brown: '#3B2A1E',
          'brown-light': '#5F4633',
          muted: '#7A6450',
          border: '#E8DAC6',
        }
      },
      fontFamily: {
        serif: ['Fraunces', 'Lora', 'Playfair Display', 'serif'],
        sans: ['Inter', 'Work Sans', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -5px rgba(59, 42, 30, 0.08), 0 4px 10px -2px rgba(59, 42, 30, 0.04)',
        'warm': '0 15px 35px -5px rgba(193, 104, 42, 0.15), 0 5px 15px -3px rgba(193, 104, 42, 0.08)',
        'card': '0 4px 20px -2px rgba(59, 42, 30, 0.06)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
