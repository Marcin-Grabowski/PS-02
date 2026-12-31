// Local check of the built site with server rendering (`vite preview` does not run Vercel functions):
//   npm run build && npm run serve
// It mimics Vercel: static files first, then the SSR paths, then the other rewrites, else 404.html with status 404.
// Redirects from vercel.json are not handled; check them on a Preview deployment.
import { createReadStream, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createGzip, gzipSync } from 'node:zlib'
import handler from '../api/ssr.js'
import { SSR_PATHS, normalizePath } from '../src/site/routes.js'

const DIST = fileURLToPath(new URL('../dist', import.meta.url))
const PORT = Number(process.env.PORT ?? 4173)
const TYPES = {
  '.avif': 'image/avif', '.css': 'text/css', '.html': 'text/html; charset=utf-8', '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg', '.js': 'text/javascript', '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain',
  '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml',
}

// The rewrite sources are paths, some ending in ":slug(a|b)".
const { rewrites } = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))
const spaRoutes = rewrites.map(({ source }) => new RegExp(`^${source.replace(':slug', '')}$`))

const isFile = (path) => {
  try {
    return statSync(path).isFile()
  } catch {
    return false
  }
}

// Vercel compresses text files; without it the local Lighthouse numbers would be far off.
const COMPRESSIBLE = /^(text|application|image\/svg)/

function sendFile(res, status, file) {
  const type = TYPES[extname(file)] ?? 'application/octet-stream'
  if (!COMPRESSIBLE.test(type)) {
    res.writeHead(status, { 'Content-Type': type })
    return createReadStream(file).pipe(res)
  }
  res.writeHead(status, { 'Content-Type': type, 'Content-Encoding': 'gzip' })
  createReadStream(file).pipe(createGzip()).pipe(res)
}

/** The same compression for the response of the function. */
function compressed(res) {
  const end = res.end.bind(res)
  res.end = (body) => {
    res.setHeader('Content-Encoding', 'gzip')
    return end(gzipSync(body))
  }
  return res
}

createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost')
  const file = join(DIST, normalize(pathname === '/' ? '/index.html' : pathname))
  if (isFile(file)) return sendFile(res, 200, file)
  if (SSR_PATHS.includes(normalizePath(pathname))) return handler(req, compressed(res))
  if (spaRoutes.some((route) => route.test(pathname))) return sendFile(res, 200, join(DIST, 'index.html'))
  sendFile(res, 404, join(DIST, '404.html'))
}).listen(PORT, () => console.log(`http://localhost:${PORT}`))
