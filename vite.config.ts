import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Vite binds localhost to ::1. Cursor owns 127.0.0.1:5173 and resets it.
    // Firefox dials ws://localhost on that IPv4 socket, so the client must use ::1.
    ws: {
      host: '[::1]',
    },
  },
})
