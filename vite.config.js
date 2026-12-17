import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Відносний base: працює і на GitHub Pages (/repo/), і на Netlify/Vercel (/).
  base: './',
  plugins: [react()],
})
