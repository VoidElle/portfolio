// Shrinks the drawings exported from Penpot into src/soilcue/plants/.
// Usage: node scripts/soilcue-plants.mjs <folder with the exported SVGs>
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const from = process.argv[2]
if (!from) throw new Error('usage: node scripts/soilcue-plants.mjs <source folder>')
const to = new URL('../src/soilcue/plants/', import.meta.url).pathname
mkdirSync(to, { recursive: true })

const shrink = (svg, file) => {
  // ids go, except the ones a gradient is called by: those get the file's name, so that they stay apart
  const used = new Set([...svg.matchAll(/url\(#([^)]*)\)/g)].map(m => m[1]))
  const own = id => `${file.replace('.svg', '')}-${id}`
  return svg
  .replace(/ id="([^"]*)"/g, (_, id) => used.has(id) ? ` id="${own(id)}"` : '')
  .replace(/url\(#([^)]*)\)/g, (_, id) => `url(#${own(id)})`)
  .replace(/<path d="[^"]*" fill="none"(?: stroke-[a-z]+="[a-z]+")* style="fill:none" \/>/g, '') // draws nothing
  .replace(/;?fill-opacity:(none|1)(?=[;"])/g, '')
  .replace(/;stroke-opacity:1(?=[;"])/g, '')
  // only the path points: rounding a transform matrix would turn the leaves
  .replace(/ d="[^"]*"/g, d => d.replace(/-?\d+\.\d{2,}/g, n => String(Math.round(n * 10) / 10)))
}

/** The `<g id="name">…</g>` element, nested groups included. */
function group(svg, name) {
  const start = svg.indexOf(`<g id="${name}"`)
  if (start < 0) throw new Error(`no group ${name}`)
  const tag = /<g[\s>]|<\/g>/g
  tag.lastIndex = start
  for (let depth = 0, m; (m = tag.exec(svg));) {
    depth += m[0] === '</g>' ? -1 : 1
    if (!depth) return svg.slice(start, tag.lastIndex)
  }
  throw new Error(`group ${name} never closes`)
}

for (const file of readdirSync(from).filter(f => f.endsWith('.svg'))) {
  let svg = readFileSync(join(from, file), 'utf8')
  if (file === 'monstera-up.svg') continue // the same plant as monstera-droop without its leaf
  // the soil stretches to any width at a fixed height
  if (file.startsWith('soil-')) svg = svg.replace('<svg ', '<svg preserveAspectRatio="none" ')
  if (file !== 'monstera-droop.svg') {
    writeFileSync(join(to, file), shrink(svg, file))
    continue
  }
  // two files with the same viewBox, so that the folded leaf can rise over the plant
  const leaf = ['stem-outline', 'leaf-outline', 'stem', 'leaf'].map(name => group(svg, name))
  const open = svg.match(/^<svg[^>]*><g transform="[^"]*">/)[0]
  writeFileSync(join(to, 'monstera-plant.svg'), shrink(leaf.reduce((all, part) => all.replace(part, ''), svg), file))
  writeFileSync(join(to, 'monstera-leaf.svg'), shrink(`${open}${leaf.join('')}</g></svg>`, file))
}
