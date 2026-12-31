// Runs after both builds:
// 1. turns dist/index.html into a module, so api/ssr.js gets the template by a plain import (Vercel then includes it
//    in the function),
// 2. removes dist/index.html: Vercel serves static files before rewrites, so "/" would skip server rendering,
// 3. renders dist/404.html, which Vercel serves with status 404 for every unknown address.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'
import { SITE_URL } from '../src/lib/site-meta.js'

const index = new URL('../dist/index.html', import.meta.url)
const template = readFileSync(index, 'utf8')
writeFileSync(new URL('../dist-ssr/template.js', import.meta.url), `export default ${JSON.stringify(template)}\n`)
rmSync(index)

// Any address without a page renders the 404 screen.
const { html } = await render({ url: new URL('/404', SITE_URL), template })
writeFileSync(new URL('../dist/404.html', import.meta.url), html)
