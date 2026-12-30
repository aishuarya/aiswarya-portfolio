import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { posts } from './scripts/posts-plugin'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), posts()],
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)) },
  build: { copyPublicDir: !isSsrBuild },
}))
