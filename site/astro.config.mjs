import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://ui-kit.jaisehgal.com',
  trailingSlash: 'always',
  server: { port: 5174 },
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()], server: { strictPort: true } },
})
