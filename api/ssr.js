// Vercel Function: server rendering of the pages listed in SSR_PATHS (vercel.json rewrites them here). The imports
// from dist-ssr/ are created by `npm run build`. scripts/serve.mjs runs this same handler locally.
import { render } from '../dist-ssr/entry-server.js'
import template from '../dist-ssr/template.js'
import { SITE_URL } from '../src/lib/site-meta.js'
import { SSR_PATHS, normalizePath } from '../src/site/routes.js'

function send(res, status, html) {
  res.statusCode = status
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.end(html)
}

export default async function handler(req, res) {
  const url = new URL(req.url, SITE_URL)
  // The rewrite passes the original path in `ssrPath`; without it, req.url is already the original address.
  const path = url.searchParams.get('ssrPath') ?? normalizePath(url.pathname)
  url.searchParams.delete('ssrPath')
  // The empty template renders in the browser, which shows the 404 page for an unknown address.
  if (!SSR_PATHS.includes(path)) return send(res, 404, template)
  url.pathname = path

  // On a Preview deployment the link preview must show that deployment, not production.
  const host = req.headers['x-forwarded-host'] ?? req.headers.host
  const socialOrigin = process.env.VERCEL_ENV === 'preview' ? `https://${host}` : SITE_URL

  try {
    const { status, html } = await render({ url, template, socialOrigin })
    send(res, status, html)
  } catch (error) {
    console.error(error)
    // The browser can still render the page from the empty template.
    send(res, 500, template)
  }
}
