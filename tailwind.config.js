/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0F',
        foreground: '#FFFFFF',
        primary: '#00C2FF',
        secondary: '#6E4DFF',
        accent: '#00E096',
        muted: '#1A1A30',
        border: '#2A2A40',
        destructive: '#FF4444',
        warning: '#FFAA00',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
