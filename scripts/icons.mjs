// Builds the icon fonts and src/styles/icons.css from the icon classes found in src/.
//   node scripts/icons.mjs           regenerate (network + python3 with `pip install fonttools brotli`; PYTHON=... to pick one)
//   node scripts/icons.mjs --check   fail if src/ uses an icon that icons.css lacks (part of `npm run build`)
// Font Awesome reserves its name (OFL), so the subsets are renamed to "Site Icons ...".
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const src = fileURLToPath(new URL('../src/', import.meta.url))
const cssFile = join(src, 'styles/icons.css')
const fail = message => { console.error(`icons: ${message}`); process.exit(1) }

// "fas fa-x", "fab fa-x", "devicon-x" or "devicon-x colored"
function usedIcons() {
  const used = new Set()
  for (const file of readdirSync(src, { recursive: true })) {
    // Soilcue draws its own art and never loads icons.css
    if (!/\.tsx?$/.test(file) || file.startsWith(`soilcue${sep}`)) continue
    const code = readFileSync(join(src, file), 'utf8')
    if (/\b(fa|devicon)-\$\{/.test(code)) fail(`${file}: icon class built at run time, write it in full`)
    for (const [, devicon, style, fa] of code.matchAll(/(?<![\w-])(?:(devicon-[a-z0-9-]+(?: colored)?)|(?:(fas|fab) )?(fa-[a-z0-9-]+))/g)) {
      if (devicon) used.add(devicon)
      else if (style) used.add(`${style} ${fa}`)
      else fail(`${file}: "${fa}" must follow "fas" or "fab" (other styles and utilities are not supported)`)
    }
  }
  return [...used].sort()
}

const used = usedIcons()

if (process.argv.includes('--check')) {
  const built = new Set(readFileSync(cssFile, 'utf8').match(/^\/\* icons: (.*) \*\/$/m)?.[1].split(', '))
  const missing = used.filter(icon => !built.has(icon))
  if (missing.length) fail(`not in the icon fonts: ${missing.join(', ')}. Run: node scripts/icons.mjs`)
  console.log(`icons: ${used.length} used, all in icons.css`)
  process.exit(0)
}

const FA = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0'
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0'
const work = mkdtempSync(join(tmpdir(), 'icons-'))
process.on('exit', () => rmSync(work, { recursive: true, force: true }))

async function download(url, sha256) {
  const response = await fetch(url)
  if (!response.ok) fail(`${url}: HTTP ${response.status}`)
  const body = Buffer.from(await response.arrayBuffer())
  const got = createHash('sha256').update(body).digest('hex')
  if (got !== sha256) fail(`${url}: unexpected content (sha256 ${got})`)
  const path = join(work, url.split('/').pop())
  writeFileSync(path, body)
  return path
}

// top-level rules only, which is all the glyph and colour rules are
const rules = css => [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selectors, body]) => ({
  selectors: selectors.replace(/\/\*[\s\S]*?\*\/|@charset[^;]*;|\uFEFF/g, '').trim().split(','),
  body,
}))

function codepoint(content) {
  const value = content.slice(1, -1)
  return value.startsWith('\\') ? parseInt(value.slice(1), 16) : value.codePointAt(0)
}

// Keeps the original rules (and their order) for the classes in `names`; returns them with the codepoints they print.
function pick(sheet, names, colored) {
  const out = [], codes = new Map()
  for (const { selectors, body } of rules(sheet)) {
    const content = body.match(/^content:("[^"]*")$/)?.[1]
    const color = !content && /^color:#[0-9a-f]+$/i.test(body)
    const kept = selectors.filter(selector => {
      const [, name, rest] = selector.match(/^\.((?:fa|devicon)-[a-z0-9-]+)(.*)$/) ?? []
      return content ? names.has(name) && /^::?before$/.test(rest) : color && rest === '.colored' && colored.has(name)
    })
    if (!kept.length) continue
    if (content) for (const selector of kept) codes.set(selector.slice(1, selector.indexOf(':')), codepoint(content))
    out.push(content
      ? `${kept.join(',')}{content:"\\${codepoint(content).toString(16)}"}`
      : `${kept.join(',')}{${body}}`)
  }
  const unknown = [...names].filter(name => !codes.has(name))
  if (unknown.length) fail(`no such icon in the original fonts: ${unknown.join(', ')}`)
  return { css: out.join('\n'), codes: [...new Set(codes.values())] }
}

const SUBSET = `
import sys
from fontTools import subset
source, out, family, notice, codes = sys.argv[1:]
codes = [int(c) for c in codes.split(',')]
options = subset.Options()
options.flavor = 'woff2'
options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
font = subset.load_font(source, options)
missing = [hex(c) for c in codes if c not in font.getBestCmap()]
if missing:
    sys.exit('icons: glyphs missing from ' + source + ': ' + ', '.join(missing))
subsetter = subset.Subsetter(options)
subsetter.populate(unicodes=codes)
subsetter.subset(font)
for record in font['name'].names:
    if record.nameID in (1, 3, 4):
        record.string = family
    elif record.nameID == 6:
        record.string = family.replace(' ', '')
if 'CFF ' in font:
    cff = font['CFF '].cff
    cff.fontNames = [family.replace(' ', '')]
    cff.topDictIndex[0].FullName = cff.topDictIndex[0].FamilyName = family
# the served file carries its own copyright and licence (OFL and MIT ask every copy to)
font['name'].setName(notice, 0, 3, 1, 0x409)
subset.save_font(font, out, options)
`

const [faCss, deviconCss, solid, brands, devicon] = await Promise.all([
  download(`${FA}/css/all.min.css`, '1edb1725a9ea8ca4dcf2f5508cee183218aa1685e47c1b23056717f754f58ebf'),
  download(`${DEVICON}/devicon.min.css`, 'fe6b37ed6edcbb9172c0c7739c5dc52f4ca7cc033ed9e8f665ed4ac67a9950fe'),
  download(`${FA}/webfonts/fa-solid-900.woff2`, '7152a6933ee3d690ec2af3d09da9d701723d16aa3410a6d80f28ff8866f3b880'),
  download(`${FA}/webfonts/fa-brands-400.woff2`, '748332090c4b8e20f95d0ff59f0be20fa9c889359d3b36d4b886d73376054207'),
  download(`${DEVICON}/fonts/devicon.ttf`, '6930fe0a0f9eeac18728656da121214fa7a2fbbc8f42e3d8a103342735c4f7e8'),
])

const FA_NOTICE = 'Copyright (c) 2023 Fonticons, Inc. (https://fontawesome.com). Subset of Font Awesome Free 6.4.0, SIL OFL 1.1.'
const faNames = style => new Set(used.filter(i => i.startsWith(`${style} `)).map(i => i.split(' ')[1]))
const tech = used.filter(i => i.startsWith('devicon-'))
const fonts = [
  { file: 'icons-solid', family: 'Site Icons Solid', notice: FA_NOTICE, source: solid, sheet: faCss, names: faNames('fas') },
  { file: 'icons-brands', family: 'Site Icons Brands', notice: FA_NOTICE, source: brands, sheet: faCss, names: faNames('fab') },
  { file: 'icons-tech', family: 'Site Icons Tech', notice: 'Copyright (c) 2015 konpa (Devicon). MIT License.', source: devicon, sheet: deviconCss,
    names: new Set(tech.map(i => i.split(' ')[0])),
    colored: new Set(tech.filter(i => i.endsWith(' colored')).map(i => i.split(' ')[0])) },
]

const glyphRules = fonts.map(({ file, family, notice, source, sheet, names, colored = new Set() }) => {
  const { css, codes } = pick(readFileSync(sheet, 'utf8'), names, colored)
  const python = process.env.PYTHON ?? 'python3'
  try {
    execFileSync(python, ['-I', '-c', SUBSET, source, join(src, 'assets/fonts', `${file}.woff2`), family, notice, codes.join(',')], { stdio: 'inherit' })
  } catch {
    fail(`${file}: subsetting failed with ${python}, see above (needs: pip install fonttools brotli)`)
  }
  return css
})

// ?no-inline: a small font must stay a file, not end up in the CSS every route downloads
const face = ({ file, family }, weight) =>
  `@font-face{font-family:"${family}";font-style:normal;font-weight:${weight};font-display:block;src:url("../assets/fonts/${file}.woff2?no-inline") format("woff2")}`

writeFileSync(cssFile, `/* Generated by scripts/icons.mjs: do not edit. Outside any @layer on purpose, so it beats Tailwind utilities.
   Icons and rules from Font Awesome Free 6.4.0 and Devicon 2.17.0, licences in src/assets/fonts/. */
/* icons: ${used.join(', ')} */
${face(fonts[0], 900)}
${face(fonts[1], 400)}
${face(fonts[2], 'normal')}
.fab,.fas{-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;display:inline-block;font-style:normal;font-variant:normal;line-height:1;text-rendering:auto}
.fas{font-family:"Site Icons Solid";font-weight:900}
.fab{font-family:"Site Icons Brands";font-weight:400}
[class^=devicon-],[class*=" devicon-"]{font-family:"Site Icons Tech" !important;speak:never;font-style:normal;font-weight:normal;font-variant:normal;text-transform:none;line-height:1;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
${glyphRules.join('\n')}
`)
console.log(`icons: wrote 3 fonts and icons.css for ${used.length} icons`)
