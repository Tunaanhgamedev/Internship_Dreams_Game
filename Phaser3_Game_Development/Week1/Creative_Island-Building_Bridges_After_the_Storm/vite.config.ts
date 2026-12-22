import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) {
            return id.includes('three.core') ? 'geometry' : 'scene'
          }
          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'ui'
        }
      }
    }
  }
})
