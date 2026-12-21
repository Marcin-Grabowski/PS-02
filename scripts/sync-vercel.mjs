// Generuje rewrites w vercel.json z adresów w src/site/routes.js (jedno źródło tras).
//   node scripts/sync-vercel.mjs          zapisuje vercel.json
//   node scripts/sync-vercel.mjs --check  kończy się błędem, gdy vercel.json jest nieaktualny (używa tego `npm run build`)
// Dynamiczne adresy (z :slug) są tu, bo w routes.js są funkcjami, a Vercel potrzebuje wzorca.
import { readFileSync, writeFileSync } from 'node:fs'
import * as routes from '../src/site/routes.js'

const DYNAMIC = ['/kursy-roczne/:slug', '/kursy-krotkie/:slug', '/blog/:slug']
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
