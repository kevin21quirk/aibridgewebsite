// Build step 3 of 3 (see package.json "build"): turns the single-page app into one real
// HTML file per route. Without this every URL serves the same empty shell with the
// homepage's title and description, which is what non-JavaScript crawlers, social link
// previews and AI search tools index.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const { render, ROUTES, ORIGIN, routeMeta, jsonLdFor, indexableRoutes } = await import(
  pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href
)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const text = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

function replaceOnce(html, pattern, replacement, what) {
  if (!pattern.test(html)) throw new Error(`prerender: ${what} not found in index.html`)
  return html.replace(pattern, () => replacement)
}

function page(pathname) {
  const meta = routeMeta(pathname)
  const robots = meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'
  const body = render(pathname)
  if (!body.includes('<h1')) throw new Error(`prerender: ${pathname} rendered without an <h1>`)

  let html = template
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${text(meta.title)}</title>`, 'title')
  const metas = [
    ['name', 'description', meta.description],
    ['name', 'robots', robots],
    ['property', 'og:title', meta.title],
    ['property', 'og:description', meta.description],
    ['property', 'og:url', meta.url],
    ['name', 'twitter:title', meta.title],
    ['name', 'twitter:description', meta.description],
  ]
  for (const [key, name, content] of metas) {
    html = replaceOnce(html, new RegExp(`<meta ${key}="${name}" content="[^"]*"\\s*/?>`), `<meta ${key}="${name}" content="${attr(content)}" />`, name)
  }
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${attr(meta.url)}" />`, 'canonical')

  const ld = jsonLdFor(pathname)
    .map((d) => `    <script type="application/ld+json" data-route-ld>${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`)
    .join('\n')
  if (ld) html = replaceOnce(html, /<\/head>/, `${ld}\n  </head>`, '</head>')

  return replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`, 'root element')
}

const written = []
for (const pathname of Object.keys(ROUTES)) {
  const file = pathname === '/' ? join(dist, 'index.html') : join(dist, pathname.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page(pathname))
  written.push(pathname)
}
writeFileSync(join(dist, '404.html'), page('/404'))

const today = new Date().toISOString().slice(0, 10)
const priority = (p) => (p === '/' ? '1.0' : p === '/services' || p === '/contact' ? '0.9' : p.startsWith('/services/') ? '0.8' : '0.7')
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    indexableRoutes()
      .map((p) => `  <url>\n    <loc>${ORIGIN}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority(p)}</priority>\n  </url>`)
      .join('\n') +
    `\n</urlset>\n`,
)

rmSync(join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`prerendered ${written.length} routes + 404.html + sitemap.xml (${indexableRoutes().length} indexable URLs)`)
