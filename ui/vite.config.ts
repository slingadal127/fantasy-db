import path from "path" // <-- Add this import
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3030,
    open: true
  },
  // Add the resolve configuration here
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // Map @ to the src directory
    },
  },
})
