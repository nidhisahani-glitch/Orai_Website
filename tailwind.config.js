/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        orai: {
          dark: '#0A0A0F',
          darker: '#050508',
          card: '#111827',
          accent: '#3B82F6',
          'accent-light': '#60A5FA',
          surface: '#1E293B',
        },
      },
    },
  },
  plugins: [],
};
