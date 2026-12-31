// Turns the built dist/index.html into a module, so api/ssr.js gets the template by a plain import (Vercel then
// includes it in the function).
import { readFileSync, writeFileSync } from 'node:fs'

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8')
writeFileSync(new URL('../dist-ssr/template.js', import.meta.url), `export default ${JSON.stringify(html)}\n`)
