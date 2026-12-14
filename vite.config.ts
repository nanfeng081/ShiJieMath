import { defineConfig } from 'vite'
export default defineConfig({
  optimizeDeps: { entries: ['index.html'] },
  server: {
    watch: { ignored: ['**/research/**', '**/.npm-cache/**', '**/test-results/**', '**/docs/**'] },
  },
})
