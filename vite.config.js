import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

const SITE = 'https://lucadelcorona.com'
const IMAGE_ALT = 'Soilcue, a watering app: reminders that move when you do.'
const SOILCUE_PAGES = [
  ['soilcue', 'Soilcue - Reminders that move when you do', 'A watering app that learns each plant and works from your lock screen. Coming soon for iPhone and Android.'],
  ['soilcue/privacy', 'Soilcue privacy policy', 'Soilcue collects no data. There is no account, no ads, no analytics, and the app does not connect to the internet.'],
]

// Link previews don't run JavaScript: give the Soilcue routes their own static head.
// Vercel serves these files before the SPA rewrite.
function soilcueHtml() {
  let outDir
  return {
    name: 'soilcue-html',
    apply: 'build',
    configResolved(config) { outDir = resolve(config.root, config.build.outDir) },
    closeBundle() {
      const base = readFileSync(join(outDir, 'index.html'), 'utf8')
        .replace(/<title>[\s\S]*?<\/title>/, '')
        .replace(/<meta\s+(name="(description|theme-color|twitter:[^"]*)"|property="og:[^"]*")[^>]*>/g, '')
        .replace(/<link\s[^>]*(rel="(canonical|preconnect)"|href="https:)[^>]*>/g, '')
        .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/\n\s*(?=\n)/g, '')
      // the page must not call third parties: fail the build if index.html grows a tag this misses
      if (/(src|href)="(https?:)?\/\//.test(base)) throw new Error('soilcue-html: third-party URL left in head')
      for (const [path, title, description] of SOILCUE_PAGES) {
        const url = `${SITE}/${path}`
        const image = `${SITE}/soilcue/preview.png`
        const tags = [
          `<title>${title}</title>`,
          `<meta name="description" content="${description}" />`,
          `<link rel="canonical" href="${url}" />`,
          '<meta name="theme-color" content="#F3F0E6" />',
          ...Object.entries({ type: 'website', url, site_name: 'Soilcue', locale: 'en_US', title, description, image, 'image:width': 1200, 'image:height': 630, 'image:alt': IMAGE_ALT })
            .map(([key, value]) => `<meta property="og:${key}" content="${value}" />`),
          ...Object.entries({ card: 'summary_large_image', title, description, image, 'image:alt': IMAGE_ALT })
            .map(([key, value]) => `<meta name="twitter:${key}" content="${value}" />`),
        ]
        mkdirSync(join(outDir, path), { recursive: true })
        writeFileSync(join(outDir, path, 'index.html'), base.replace('</head>', `  ${tags.join('\n    ')}\n  </head>`))
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), svgr(), soilcueHtml()]
})
