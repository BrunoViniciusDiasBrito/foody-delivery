import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@/': path.resolve('./'),
      '@/app': path.resolve(import.meta.dirname, './src/app'),
      '@/entities': path.resolve(import.meta.dirname, './src/entities'),
      '@/features': path.resolve(import.meta.dirname, './src/features'),
      '@/widgets': path.resolve(import.meta.dirname, './src/widgets'),
      '@/pages': path.resolve(import.meta.dirname, './src/pages'),
      '@/shared': path.resolve(import.meta.dirname, './src/shared'),
      '@/mock': path.resolve(import.meta.dirname, './src/mock'),
    }
  }
})
