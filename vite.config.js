import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: env.VITE_SERVER_URL || 'https://mynewbackend.vercel.app',
          changeOrigin: true
        },
        '/socket.io': {
          target: env.VITE_SERVER_URL || 'https://mynewbackend.vercel.app',
          changeOrigin: true,
          ws: true
        }
      }
    }
  }
})
