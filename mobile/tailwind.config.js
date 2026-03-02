/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#0F4C5C',
        secondary: '#E36414',
        background: '#F8F9FA',
        success: '#22C55E',
        warning: '#F59E0B',
        critical: '#EF4444',
      },
    },
  },
  plugins: [],
}
