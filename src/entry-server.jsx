import { Writable } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import App from './App.jsx'
import { HeadContext, headTags } from './lib/head.js'
import { SITE_URL } from './lib/site-meta.js'

const ROOT = '<div id="root"></div>'

/** Renders to a string only when everything, including lazy() pages, is ready. */
function renderBody(node) {
  return new Promise((resolve, reject) => {
    let failure
    const chunks = []
    const sink = new Writable({
      write(chunk, _encoding, done) {
        chunks.push(chunk)
        done()
      },
    })
    sink.on('finish', () => resolve(Buffer.concat(chunks).toString('utf8')))
    const stream = renderToPipeableStream(node, {
      // Without this React moves a large Suspense boundary into a hidden block revealed by a script, so the content
      // would be missing without JavaScript.
      progressiveChunkSize: Number.POSITIVE_INFINITY,
      onAllReady: () => (failure ? reject(failure) : stream.pipe(sink)),
      onShellError: reject,
      onError: (error) => {
        failure = error
      },
    })
  })
}

const escapeHtml = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

// Functions as replacements: a "$" in the content must not be read as a replacement pattern.
const appendToHead = (html, element) => html.replace('</head>', () => `  ${element}\n  </head>`)

/** Puts `head` into the template, replacing the home page tags that index.html already has. */
function applyHead(template, head, socialOrigin) {
  let html = template
  if (head.title) html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(head.title)}</title>`)
  if (head.meta) {
    const socialUrl = head.meta.url.replace(SITE_URL, socialOrigin)
    for (const [tag, keyName, key, valueName, value] of headTags({ ...head.meta, socialUrl, socialOrigin })) {
      const element = `<${tag} ${keyName}="${key}" ${valueName}="${escapeHtml(value)}" />`
      const existing = new RegExp(`<${tag}\\s+${keyName}="${key}"[^>]*>`)
      html = existing.test(html) ? html.replace(existing, () => element) : appendToHead(html, element)
    }
  }
  for (const [key, json] of head.jsonLd) {
    html = appendToHead(html, `<script type="application/ld+json" data-ld="${key}">${json.replaceAll('<', '\\u003c')}</script>`)
  }
  return html
}

/**
 * The full HTML document and status code of `url` (a URL object), built on the built index.html (`template`).
 * `socialOrigin` is the address used by og:url and og:image; canonical and structured data always use SITE_URL.
 */
export async function render({ url, template, socialOrigin = SITE_URL }) {
  if (!template.includes(ROOT)) throw new Error(`The template has no ${ROOT}`)
  const head = { path: url.pathname, status: 200, jsonLd: new Map() }
  const body = await renderBody(
    <HeadContext.Provider value={head}>
      <App url={url} />
    </HeadContext.Provider>,
  )
  const html = applyHead(template, head, socialOrigin).replace(ROOT, () => `<div id="root">${body}</div>`)
  return { status: head.status, html }
}
