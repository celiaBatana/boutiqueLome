import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // deux pages : la boutique (index.html) et la page publique /fakenewsMedias (fakenews.html)
      input: { main: resolve(__dirname, 'index.html'), fakenews: resolve(__dirname, 'fakenews.html') },
    },
  },
})
