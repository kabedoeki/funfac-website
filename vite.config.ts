import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { contentPlugin } from './tools/content/plugin.ts'

// https://vite.dev/config/
export default defineConfig({
  base: '/funfac-website',
  plugins: [react(), contentPlugin()],
  build: {
    rolldownOptions: {
      input: ['index.html', '404.html'],
    },
  },
})
