import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

const HERO = 'heroCodeBackground.avif'

// index.html also answers /projects, which has no hero image: ask for it on the home only.
// The script goes before the stylesheet, which would otherwise delay it.
function heroPreload() {
  return {
    name: 'hero-preload',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        if (!bundle) return // dev
        const hero = Object.values(bundle).find(file => file.type === 'asset' && file.names.includes(HERO))
        if (!hero) throw new Error(`hero-preload: ${HERO} is not in the bundle`)
        return html.replace('<script type="module"', tag => `<script>if (location.pathname === '/') {
      var hero = document.createElement('link'); hero.rel = 'preload'; hero.as = 'image'; hero.fetchPriority = 'high'; hero.href = '/${hero.fileName}'; document.head.appendChild(hero);
    }</script>
    ${tag}`)
      },
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), svgr(), heroPreload()]
})
