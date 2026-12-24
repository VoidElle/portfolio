import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

const SITE = 'https://www.lucadelcorona.com'
const IMAGE_ALT = 'Soilcue, a plant care app. Every plant has its own pace.'
const SOILCUE_PAGES = [
  ['soilcue', 'Soilcue - Plant care that learns from you', 'A free plant care app that reminds you when to water and learns from what you do. For iPhone and Android.'],
  ['soilcue/privacy', 'Soilcue privacy policy', 'Soilcue collects no data. There is no account, no ads, no analytics, and the app does not connect to the internet.'],
  ['soilcue/accessibility', 'Soilcue accessibility', 'How accessible Soilcue is: WCAG 2.2 level AA, what was checked and the known limits.'],
]

// Link previews don't run JavaScript: give the Soilcue routes their own static head.
// Vercel serves these files before the SPA rewrite.
// They also carry an inline loader (splash.html), so it shows before any script or font.
function soilcueHtml() {
  let outDir, building, splashFile, preload, homePreload, heroPreload
  // The built stylesheet moves below the loader: in the head it would hold back the first paint.
  const withSplash = html => {
    let styles = ''
    return html
      .replace('href="/icon.svg"', 'href="/soilcue/icon.svg"')
      .replace(/<link rel="stylesheet"[^>]*href="\/assets\/[^>]*>\s*/g, link => { styles += link.trim(); return '' })
      .replace(/<script type="module"(?=[^>]*\ssrc=)/g, `$& onerror="window.scFailed=true;window.scFail&&window.scFail()"`)
      .replace('<body>', () => `<body>\n${readFileSync(splashFile, 'utf8')}${styles}`)
  }
  return {
    name: 'soilcue-html',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
      building = config.command === 'build'
      splashFile = resolve(config.root, 'src/soilcue/splash.html')
    },
    // What the Soilcue pages need next is asked for at once, under the names this build gave it.
    generateBundle(_, bundle) {
      const files = Object.values(bundle)
      const chunk = path => {
        const found = files.find(f => f.facadeModuleId?.endsWith(path))
        if (!found) throw new Error(`soilcue-html: the ${path} chunk is not in the bundle`)
        return found
      }
      // a lazy chunk and what it imports, without the entry
      const modules = app => [app.fileName, ...app.imports.filter(name => !bundle[name].isEntry)]
        .map(name => `<link rel="modulepreload" crossorigin href="/${name}">`)
      const app = chunk('/src/soilcue/SoilcueApp.tsx')
      // the portfolio is lazy only to spare the Soilcue pages: its own HTML asks for it at once
      const portfolio = chunk('/src/PortfolioApp.tsx')
      const url = name => {
        const file = files.find(f => f.type === 'asset' && f.names.includes(name))
        if (!file) throw new Error(`soilcue-html: ${name} is not in the bundle`)
        return `/${file.fileName}`
      }
      // no font preloads: measured, they delay the first paint on a slow phone
      homePreload = [
        ...modules(portfolio),
        ...[...portfolio.viteMetadata.importedCss].map(name => `<link rel="stylesheet" crossorigin href="/${name}">`),
      ]
      // dist/index.html also answers /projects, which has no hero image: ask for it on the home only
      heroPreload = `<script>if (location.pathname === '/') {
      var hero = document.createElement('link'); hero.rel = 'preload'; hero.as = 'image'; hero.fetchPriority = 'high'; hero.href = '${url('heroCodeBackground.avif')}'; document.head.appendChild(hero);
    }</script>`
      const shared = [
        `<link rel="preload" as="font" type="font/woff2" crossorigin href="${url('Gabarito.woff2')}">`,
        ...modules(app),
        ...[...app.viteMetadata.importedCss].map(name => `<link rel="preload" as="style" crossorigin href="/${name}">`),
      ]
      // the landing's store badges, in the language LangContext will pick
      const badges = Object.fromEntries(['en', 'it'].map(l => [l, [url(`app-store-${l}.svg`), url(`google-play-${l}.png`)]]))
      const pick = `<script>(function () {
      var lang; try { lang = localStorage.getItem('lang') } catch (e) {}
      if (lang !== 'en' && lang !== 'it') lang = navigator.language.indexOf('it') === 0 ? 'it' : 'en';
      (${JSON.stringify(badges)})[lang].forEach(function (href) {
        var link = document.createElement('link'); link.rel = 'preload'; link.as = 'image'; link.href = href; document.head.appendChild(link);
      });
    })()</script>`
      preload = { soilcue: [...shared, pick], 'soilcue/privacy': shared, 'soilcue/accessibility': shared }
    },
    transformIndexHtml(html, { server, originalUrl }) {
      if (server && /^\/soilcue(\/(privacy|accessibility))?\/?([?#]|$)/.test(originalUrl ?? '')) return withSplash(html)
    },
    closeBundle() {
      if (!building) return
      const home = readFileSync(join(outDir, 'index.html'), 'utf8')
      const base = home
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
          // the landing starts on its green hero, the text pages on paper
          `<meta name="theme-color" content="${path === 'soilcue' ? '#1F6F43' : '#F3F0E6'}" />`,
          ...Object.entries({ type: 'website', url, site_name: 'Soilcue', locale: 'en_US', title, description, image, 'image:width': 1200, 'image:height': 630, 'image:alt': IMAGE_ALT })
            .map(([key, value]) => `<meta property="og:${key}" content="${value}" />`),
          ...Object.entries({ card: 'summary_large_image', title, description, image, 'image:alt': IMAGE_ALT })
            .map(([key, value]) => `<meta name="twitter:${key}" content="${value}" />`),
        ]
        mkdirSync(join(outDir, path), { recursive: true })
        writeFileSync(join(outDir, path, 'index.html'), withSplash(base.replace('</head>', () => `  ${[...tags, ...preload[path]].join('\n    ')}\n  </head>`)))
      }
      // after the Soilcue pages are made from it, so that they don't get these
      // the hero script goes before the stylesheet, which would otherwise delay it
      writeFileSync(join(outDir, 'index.html'), home
        .replace('<script type="module"', tag => `${heroPreload}\n    ${tag}`)
        .replace('</head>', () => `  ${homePreload.join('\n    ')}\n  </head>`))
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), svgr(), soilcueHtml()]
})
