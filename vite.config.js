import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  // public/ belongs to the browser build only, not to the server bundle in dist-ssr/.
  build: { copyPublicDir: !isSsrBuild },
  // host: true = listen on IPv4 and IPv6, so Safari (which tries ::1 first for localhost) sees the server.
  server: { host: true },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
}))
