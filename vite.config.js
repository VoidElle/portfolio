import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, defineConfig } from 'vite'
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
// They also carry the page itself, rendered here in both languages, so it shows before any script.
function soilcueHtml() {
  let outDir, root, mode, building, bootFile, preload, fontPreload, homePreload, heroPreload
  const boot = () => readFileSync(bootFile, 'utf8').split(/<!-- (?:before-root|styles|after-root) -->/).map(part => part.replace(/<!--[\s\S]*?-->\n?/g, ''))
  const withIcon = html => html.replace('href="/icon.svg"', 'href="/soilcue/icon.svg"')
  // the SSR build of prerender.tsx: same plugins, so the same asset names as the pages' own build
  async function prerenderer() {
    const dir = resolve(root, 'node_modules/.soilcue-prerender')
    await build({ configFile: false, root, mode, logLevel: 'error', plugins: [react(), svgr()], build: { ssr: 'src/soilcue/prerender.tsx', outDir: dir } })
    const { render } = await import(`${pathToFileURL(join(dir, 'prerender.js')).href}?${Date.now()}`)
    rmSync(dir, { recursive: true })
    return render
  }
  // Inline, the styles save the first paint a round trip. The disabled link is never fetched: it is there
  // for Vite's loader, which would otherwise add the stylesheet again when the app's chunk is imported.
  const withStyles = html => html.replace(/<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+)">/g,
    (_, href) => `<style>${readFileSync(join(outDir, href), 'utf8')}</style>\n    <link rel="stylesheet" crossorigin href="${href}" disabled>`)
  // English in #root, Italian beside it: boot.html swaps them before the first paint.
  function withPage(html, path, render) {
    const [head, splash, before, after] = boot()
    let styles = ''
    const [en, it] = ['en', 'it'].map(lang => {
      const markup = render(`/${path}`, lang)
      for (const [, url] of markup.matchAll(/(?:src|srcSet)="([^"]*)"/g)) {
        if (!url.startsWith('data:') && !(url.startsWith('/assets/') && existsSync(join(outDir, url)))) {
          throw new Error(`soilcue-html: the prerendered /${path} asks for ${url}, which this build did not write`)
        }
      }
      return markup
    })
    if (!html.includes('<div id="root"></div>')) throw new Error('soilcue-html: no empty #root to fill')
    // email_off: Cloudflare would rewrite the addresses, and React would not find the markup it expects
    return withIcon(html)
      .replace('<html lang="en">', `<html lang="en" class="sc-page${path === 'soilcue' ? ' sc-home' : ''}">`)
      // first of all, so that nothing is fetched ahead of the font the splash waits for
      .replace('<meta charset="UTF-8" />', meta => `${meta}\n    ${fontPreload}`)
      // below the splash, which is painted while they arrive
      .replace(/<link rel="stylesheet" crossorigin href="\/assets\/[^>]*>\s*/g, link => { styles += link.trim(); return '' })
      .replace('</head>', () => `${head}</head>`)
      .replace(/<script type="module"(?=[^>]*\ssrc=)/g, `$& onerror="window.scFailed=true;window.scFail&&window.scFail()"`)
      .replace('<div id="root"></div>', () => `<!--email_off-->${splash}${styles}${before}<div id="root" data-prerendered>${en}</div>\n<template id="sc-it">${it}</template>\n${after}<!--/email_off-->`)
  }
  return {
    name: 'soilcue-html',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
      root = config.root
      mode = config.mode
      building = config.command === 'build'
      bootFile = resolve(config.root, 'src/soilcue/boot.html')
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
      // no font preloads: measured, they delay the first paint on a slow phone
      homePreload = [...modules(portfolio), ...[...portfolio.viteMetadata.importedCss].map(name => `<link rel="stylesheet" crossorigin href="/${name}">`)]
      const url = name => {
        const file = files.find(f => f.type === 'asset' && f.names.includes(name))
        if (!file) throw new Error(`soilcue-html: ${name} is not in the bundle`)
        return `/${file.fileName}`
      }
      // dist/index.html also answers /projects, which has no hero image: ask for it on the home only
      heroPreload = `<script>if (location.pathname === '/') {
      var hero = document.createElement('link'); hero.rel = 'preload'; hero.as = 'image'; hero.fetchPriority = 'high'; hero.href = '${url('heroCodeBackground.avif')}'; document.head.appendChild(hero);
    }</script>`
      // the stylesheets hold back the first paint of the prerendered page (withStyles inlines them); the scripts do not
      const css = [...app.viteMetadata.importedCss].map(name => `<link rel="stylesheet" crossorigin href="/${name}">`)
      // the landing's store badges, in the language LangContext will pick (the images themselves are lazy)
      const badges = Object.fromEntries(['en', 'it'].map(l => [l, [url(`app-store-${l}.svg`), url(`google-play-${l}.png`)]]))
      const pick = `<script>(function () {
      var lang; try { lang = localStorage.getItem('lang') } catch (e) {}
      if (lang !== 'en' && lang !== 'it') lang = navigator.language.indexOf('it') === 0 ? 'it' : 'en';
      (${JSON.stringify(badges)})[lang].forEach(function (href) {
        var link = document.createElement('link'); link.rel = 'preload'; link.as = 'image'; link.href = href; document.head.appendChild(link);
      });
    })()</script>`
      fontPreload = `<link rel="preload" as="font" type="font/woff2" crossorigin fetchpriority="high" href="${url('Gabarito.woff2')}">`
      const shared = [
        ...css,
        ...modules(app),
      ]
      // ahead of the stylesheets: a script after them would wait for them
      preload = { soilcue: [pick, ...shared], 'soilcue/privacy': shared, 'soilcue/accessibility': shared }
    },
    // dev renders in the browser, without the prerender
    transformIndexHtml(html, { server, originalUrl }) {
      if (server && /^\/soilcue(\/(privacy|accessibility))?\/?([?#]|$)/.test(originalUrl ?? '')) return withIcon(html)
    },
    async closeBundle() {
      if (!building) return
      const render = await prerenderer()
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
        // the app's stylesheet before the entry's, the order the browser had them in when the app added its own
        const html = base.replace('<link rel="stylesheet"', () => `${preload[path].join('\n    ')}\n    <link rel="stylesheet"`)
          .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
        writeFileSync(join(outDir, path, 'index.html'), withStyles(withPage(html, path, render)))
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
