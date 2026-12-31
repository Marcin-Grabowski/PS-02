// Local preview of the built site (`vite preview` does not run Vercel functions):
//   npm run build && npm run serve
// It mimics Vercel with the rules from vercel.json: redirects and the trailing slash, then static files, then the
// rewrites to the function, else 404.html with status 404.
import { createReadStream, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createGzip, gzipSync } from 'node:zlib'
import handler from '../api/ssr.js'
import { normalizePath } from '../src/site/routes.js'

const DIST = fileURLToPath(new URL('../dist', import.meta.url))
const PORT = Number(process.env.PORT ?? 4173)
const TYPES = {
  '.avif': 'image/avif', '.css': 'text/css', '.html': 'text/html; charset=utf-8', '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg', '.js': 'text/javascript', '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain',
  '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml',
}

// The rewrite sources are paths, some ending in ":slug(a|b)".
const { rewrites, redirects } = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))
const routes = rewrites.map(({ source }) => new RegExp(`^${source.replace(':slug', '')}$`))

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
  const { pathname, search } = new URL(req.url, 'http://localhost')
  const path = normalizePath(pathname) || '/'
  // "trailingSlash": false and the redirects.
  const target = path !== pathname ? path : redirects.find(({ source }) => source === pathname)?.destination
  if (target) {
    // The query goes before the "#section" of the target.
    const [base, hash] = target.split('#')
    return res.writeHead(308, { Location: `${base}${search}${hash ? `#${hash}` : ''}` }).end()
  }
  const file = join(DIST, normalize(pathname))
  if (isFile(file)) return sendFile(res, 200, file)
  if (routes.some((route) => route.test(pathname))) return handler(req, compressed(res))
  sendFile(res, 404, join(DIST, '404.html'))
}).listen(PORT, () => console.log(`http://localhost:${PORT}`))
