// Generates the rewrites in vercel.json plus public/sitemap.xml and public/robots.txt: routes from src/site/routes.js,
// the site address from src/lib/site-meta.js.
//   node scripts/sync-vercel.mjs          writes these files
//   node scripts/sync-vercel.mjs --check  fails when any of them is out of date or the URLs in index.html
//                                         do not start with SITE_URL (used by `npm run build`)
// URLs with a slug (course, article) get a rule only for existing slugs, which the script reads from the data files.
// Paths in SSR_PATHS go to the server rendering function (api/ssr.js) instead of index.html.
// So a non-existent URL (e.g. /blog/nie-ma) is not rewritten to index.html but gets a real HTTP 404 (dist/404.html),
// not "200 with a 404 screen". A new course or article needs `npm run sync:routes`; the build checks that vercel.json
// is up to date.
import { readFileSync, writeFileSync } from 'node:fs'
import { SITE_URL } from '../src/lib/site-meta.js'
import * as routes from '../src/site/routes.js'

// Slugs are read from the source code (regex), because the data files import images and cannot be loaded in Node.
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
  // "/" serves index.html without a rule.
  .filter((path) => path !== routes.HOME_PATH)

// Left out of the sitemap: the placeholder page for an article in progress ("/" gets its own empty entry below).
const EXCLUDED = [routes.ARTICLE_PENDING_PATH]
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

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`

const file = new URL('../vercel.json', import.meta.url)
const sitemapFile = new URL('../public/sitemap.xml', import.meta.url)
const robotsFile = new URL('../public/robots.txt', import.meta.url)
const config = JSON.parse(readFileSync(file, 'utf8'))
const destinationOf = (source) => (routes.SSR_PATHS.includes(source) ? `/api/ssr?ssrPath=${source}` : '/index.html')
const rules = [...STATIC, ...DYNAMIC].map((source) => `    { "source": "${source}", "destination": "${destinationOf(source)}" }`)
// One rule per line, as in a hand-written file; the rest of the config (everything but rewrites) stays unchanged.
const { rewrites: _previous, ...rest } = config
const next = `${JSON.stringify({ rewrites: '__REWRITES__', ...rest }, null, 2).replace('"__REWRITES__"', `[\n${rules.join(',\n')}\n  ]`)}\n`

if (process.argv.includes('--check')) {
  const read = (target) => { try { return readFileSync(target, 'utf8') } catch { return null } }
  if (read(file) !== next || read(sitemapFile) !== sitemap || read(robotsFile) !== robots) {
    console.error('vercel.json, public/sitemap.xml lub public/robots.txt jest nieaktualny. Uruchom: npm run sync:routes')
    process.exit(1)
  }
  // index.html is static, so its URLs are typed in by hand.
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  const urls = ['og:url', 'og:image'].map((property) => [property, html.match(new RegExp(`property="${property}" content="([^"]*)"`))?.[1]])
  // In the structured data, the site's own URLs are "@id", "url" and "logo" (sameAs points elsewhere).
  const collect = (node) => Object.entries(node ?? {}).flatMap(([key, value]) =>
    typeof value === 'object' ? collect(value) : ['@id', 'url', 'logo'].includes(key) ? [[`ld+json ${key}`, value]] : [])
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1]
  if (!ld) throw new Error('index.html: brak danych strukturalnych (ld+json)')
  urls.push(...collect(JSON.parse(ld)))
  const wrong = urls.filter(([, url]) => !url?.startsWith(`${SITE_URL}/`))
  if (wrong.length) {
    console.error(`index.html: ${wrong.map(([name]) => name).join(', ')} nie zaczyna się od ${SITE_URL}/`)
    process.exit(1)
  }
} else {
  writeFileSync(file, next)
  writeFileSync(sitemapFile, sitemap)
  writeFileSync(robotsFile, robots)
}
