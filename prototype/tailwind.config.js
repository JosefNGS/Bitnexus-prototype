/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-deep': '#030712',
        'bg-card': '#111827',
        'bg-elevated': '#1f2937',
        'nexus-purple': '#7c3aed',
        'nexus-glow': '#8b5cf6',
        'wealth-gold': '#fbbf24',
        'signal-green': '#10b981',
        'alert-red': '#ef4444',
        'tech-cyan': '#06b6d4',
      },
      fontFamily: {
        'heading': ['Space Grotesk', 'Syne', 'sans-serif'],
        'body': ['Inter', 'Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}



