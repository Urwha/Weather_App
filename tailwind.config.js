/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'sunny': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'cloudy': 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'rainy': 'linear-gradient(135deg, #4c6ef5 0%, #764ba2 100%)',
        'snow': 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
      },
    },
  },
  plugins: [],
}
