/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FAF6F0',
          card: '#FFFFFF',
          dark: '#F3EDE4',
        },
        espresso: {
          DEFAULT: '#2A1B18',
          hover: '#3D2925',
          light: '#4A3430',
        },
        sage: {
          DEFAULT: '#5A6E5D',
          hover: '#48594B',
          light: '#EDF3EE',
          border: '#C8D6CA',
        },
        sand: {
          DEFAULT: '#F3EDE4',
          hover: '#EAE1D4',
        },
        'muted-brown': '#6E625E',
        'border-cream': '#E6DFD5',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(42, 27, 24, 0.05)',
        lift: '0 12px 30px -4px rgba(42, 27, 24, 0.10)',
        floating: '0 20px 40px -6px rgba(42, 27, 24, 0.14)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
