import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative paths work for the GitHub Pages project URL.
export default defineConfig({
  base: './',
  plugins: [react()],
})
