import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Static HTML, one file per page (/ormondejayne -> ormondejayne.html), so any static host serves the routes as-is.
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      // Full-resolution colour (4:4:4) keeps edges between saturated colours crisp, e.g. the Ormonde Jayne header.
      config: { avif: { quality: 80, chromaSubsampling: '4:4:4', effort: 5 } },
    },
  },
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
})
