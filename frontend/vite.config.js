import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// /api is forwarded to the Spring API gateway, so the Java code needs no CORS changes
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:8080' } },
})
