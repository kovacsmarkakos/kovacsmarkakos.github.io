import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// `astro dev` converts images on every request and caches nothing, which costs about a second of CPU
// per image. In dev, serve the source PNGs as they are; the build still writes the AVIFs below.
const dev = process.argv.includes('dev')

const sharp = {
  entrypoint: 'astro/assets/services/sharp',
  // Full-resolution colour (4:4:4) keeps edges between saturated colours crisp, e.g. the Ormonde Jayne header.
  config: { avif: { quality: 80, chromaSubsampling: '4:4:4', effort: 5 } },
}

export default defineConfig({
  // Static HTML, one file per page (/ormondejayne -> ormondejayne.html), so any static host serves the routes as-is.
  site: 'https://kovacsmarkakos.github.io',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  image: { service: dev ? { entrypoint: 'astro/assets/services/noop' } : sharp },
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
})
