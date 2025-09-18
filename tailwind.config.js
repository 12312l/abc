/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,tsx}",      // 👈 nếu bạn để vue trong src gốc
    "./src/renderer/**/*.{vue,js,ts}"  // 👈 nếu bạn để vue trong renderer
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
