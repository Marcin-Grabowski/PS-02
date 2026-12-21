// Generuje rewrites w vercel.json z adresów w src/site/routes.js (jedno źródło tras).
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
const DYNAMIC = [
  ...slugRule(routes.LONG_COURSES_ROOT, '../src/site/long-courses.js'),
  ...slugRule(routes.SHORT_COURSES_PATH, '../src/site/short-course-pages.js'),
  ...slugRule(routes.BLOG_PATH, '../src/site/blog-articles.js'),
]
const STATIC = Object.entries(routes)
  .filter(([name, value]) => name.endsWith('_PATH') && typeof value === 'string')
  .map(([, value]) => value)

const file = new URL('../vercel.json', import.meta.url)
const config = JSON.parse(readFileSync(file, 'utf8'))
const rules = [...STATIC, ...DYNAMIC].map((source) => `    { "source": "${source}", "destination": "/index.html" }`)
// Reguły w jednej linii każda, jak w ręcznie pisanym pliku; reszta konfiguracji (poza rewrites) zostaje bez zmian.
const { rewrites: _previous, ...rest } = config
const next = `${JSON.stringify({ rewrites: '__REWRITES__', ...rest }, null, 2).replace('"__REWRITES__"', `[\n${rules.join(',\n')}\n  ]`)}\n`

if (process.argv.includes('--check')) {
  if (readFileSync(file, 'utf8') !== next) {
    console.error('vercel.json jest nieaktualny względem src/site/routes.js. Uruchom: npm run sync:routes')
    process.exit(1)
  }
} else {
  writeFileSync(file, next)
}
