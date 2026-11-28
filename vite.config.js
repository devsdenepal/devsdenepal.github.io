import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const spaFallback = () => ({
  name: 'spa-fallback',
  apply: 'build',
  async closeBundle() {
    const index = resolve('dist/index.html')
    await writeFile(resolve('dist/404.html'), await readFile(index))
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), spaFallback()],
})
