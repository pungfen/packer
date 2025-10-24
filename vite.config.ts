import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig(
  {
    build: { lib: { entry: 'src/index.ts' } },
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } }
  }
)
