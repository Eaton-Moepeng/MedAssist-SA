/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: '#182420',
        sand: '#F6F1E8',
        teal: {
          DEFAULT: '#0B4F4A',
          dark: '#083832',
          light: '#146B62',
        },
        gold: {
          DEFAULT: '#C89B3C',
          light: '#E0C36F',
        },
        alert: {
          DEFAULT: '#C1272D',
          dark: '#8F1C21',
          light: '#F5D3D2',
        },
        line: '#DCD3C0',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        card: '14px',
      },
      boxShadow: {
        card: '0 2px 14px rgba(24,36,32,0.08)',
      },
    },
  },
  plugins: [],
}
