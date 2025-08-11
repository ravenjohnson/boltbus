/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        'md': '1024px', // Changed the 'md' breakpoint to 640px (from default 768px)
        // You could also add a new custom breakpoint like:
        // 'my-custom-breakpoint': '700px',
      },
    },
  },
  plugins: [],
};