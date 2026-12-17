import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const base = loadEnv(mode, '.', 'PAGES_').PAGES_BASE_PATH || '/'
  return {
    base: base.endsWith('/') ? base : base + '/',
    plugins: [react(), tailwindcss()],
    server: {
      proxy: { '/api': 'http://127.0.0.1:3000' },
    },
  }
})
