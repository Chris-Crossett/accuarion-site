// Runs after the build. GitHub Pages only serves files that exist, so each page
// gets its own HTML file (a real 200 response) with its content and metadata,
// plus 404.html and sitemap.xml.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { render, PAGES, NOT_FOUND, SITE_URL } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Accuarion, Inc.',
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  foundingDate: '2018',
}

function page(url, { title, description }, { indexed = true } = {}) {
  const address = url === '/' ? `${SITE_URL}/` : SITE_URL + url
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    indexed ? `<link rel="canonical" href="${address}" />` : '<meta name="robots" content="noindex" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Accuarion" />',
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    indexed ? `<meta property="og:url" content="${address}" />` : '',
    `<meta property="og:image" content="${SITE_URL}/og.png" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    url === '/' ? `<script type="application/ld+json">${JSON.stringify(ORGANIZATION)}</script>` : '',
  ].filter(Boolean).join('\n    ')

  for (const mark of ['<!--meta-->', '<div id="root"></div>']) {
    if (!template.includes(mark)) throw new Error(`index.html is missing ${mark}`)
  }
  return template
    .replace('<!--meta-->', () => tags)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${url}">${render(url)}</div>`)
}

function write(file, html) {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

for (const [url, meta] of Object.entries(PAGES)) {
  write(url === '/' ? 'dist/index.html' : `dist${url}.html`, page(url, meta))
}
write('dist/404.html', page('/404', NOT_FOUND, { indexed: false }))
write(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(PAGES).map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join('\n')}
</urlset>
`,
)
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${Object.keys(PAGES).length} pages, 404.html and sitemap.xml`)
