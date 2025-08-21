export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",   // perhatikan: pakai ** bukan ada spasi
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7c3aed',
        secondary: '#f472b6',
      }
    },
  },
  plugins: [],
}
