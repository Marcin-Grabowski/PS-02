// Generuje rewrites w vercel.json oraz public/sitemap.xml z adresów w src/site/routes.js (jedno źródło tras).
//   node scripts/sync-vercel.mjs          zapisuje vercel.json
//   node scripts/sync-vercel.mjs --check  kończy się błędem, gdy vercel.json jest nieaktualny (używa tego `npm run build`)
// Adresy ze slugiem (kurs, artykuł) dostają regułę tylko dla istniejących slugów, które skrypt czyta z plików danych.
// Dzięki temu nieistniejący adres (np. /blog/nie-ma) nie jest przepisywany na index.html, tylko dostaje prawdziwe
// HTTP 404 (dist/404.html), a nie „200 z ekranem 404”. Nowy kurs lub artykuł wymaga `npm run sync:routes`;
// build sprawdza, czy vercel.json jest aktualny.
import { readFileSync, writeFileSync } from 'node:fs'
import * as routes from '../src/site/routes.js'

// Slugi czytamy z kodu źródłowego (regex), bo pliki danych importują obrazy i nie da się ich załadować w Node.
const slugsOf = (relativePath) =>
  [...readFileSync(new URL(relativePath, import.meta.url), 'utf8').matchAll(/\bslug: '([a-z0-9-]+)'/g)].map((match) => match[1])
const slugRule = (root, relativePath) => {
  const slugs = slugsOf(relativePath)
  if (new Set(slugs).size !== slugs.length) throw new Error(`Powtórzony slug w ${relativePath}`)
  return slugs.length ? [`${root}/:slug(${slugs.join('|')})`] : []
}
const SLUG_ROOTS = [
  [routes.LONG_COURSES_ROOT, '../src/site/long-courses.js'],
  [routes.SHORT_COURSES_PATH, '../src/site/short-course-pages.js'],
  [routes.BLOG_PATH, '../src/site/blog-articles.js'],
]
const DYNAMIC = SLUG_ROOTS.flatMap(([root, relativePath]) => slugRule(root, relativePath))
const STATIC = Object.entries(routes)
  .filter(([name, value]) => name.endsWith('_PATH') && typeof value === 'string')
  .map(([, value]) => value)

// Adres serwisu w sitemap.xml (zgodny z og:url w index.html); przy własnej domenie zmienić tutaj i w robots.txt.
const SITE_URL = 'https://psone-mocha.vercel.app'
// Poza mapą: „/strona-glowna” (duplikat „/”) i strona zastępcza artykułu w budowie.
const EXCLUDED = [routes.HOME_PATH, routes.ARTICLE_PENDING_PATH]
const sitemapPaths = [
  '',
  ...STATIC.filter((path) => !EXCLUDED.includes(path)),
  ...SLUG_ROOTS.flatMap(([root, relativePath]) => slugsOf(relativePath).map((slug) => `${root}/${slug}`)),
]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPaths.map((path) => `  <url><loc>${SITE_URL}${path || '/'}</loc></url>`).join('\n')}
</urlset>
`

const file = new URL('../vercel.json', import.meta.url)
const sitemapFile = new URL('../public/sitemap.xml', import.meta.url)
const config = JSON.parse(readFileSync(file, 'utf8'))
const rules = [...STATIC, ...DYNAMIC].map((source) => `    { "source": "${source}", "destination": "/index.html" }`)
// Reguły w jednej linii każda, jak w ręcznie pisanym pliku; reszta konfiguracji (poza rewrites) zostaje bez zmian.
const { rewrites: _previous, ...rest } = config
const next = `${JSON.stringify({ rewrites: '__REWRITES__', ...rest }, null, 2).replace('"__REWRITES__"', `[\n${rules.join(',\n')}\n  ]`)}\n`

if (process.argv.includes('--check')) {
  const read = (target) => { try { return readFileSync(target, 'utf8') } catch { return null } }
  if (read(file) !== next || read(sitemapFile) !== sitemap) {
    console.error('vercel.json lub public/sitemap.xml jest nieaktualny względem src/site/routes.js. Uruchom: npm run sync:routes')
    process.exit(1)
  }
} else {
  writeFileSync(file, next)
  writeFileSync(sitemapFile, sitemap)
}
