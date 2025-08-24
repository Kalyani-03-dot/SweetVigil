import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    // 👇 This is the key line: allows client-side routes to fallback to index.html
    fs: {
      strict: false,
    }
  },
  build: {
    outDir: 'dist'
  },
  // 👇 Optional: Add resolve alias if needed
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})
