import { useEffect } from 'react'
import { DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT, SITE_URL } from '@/lib/site-meta.js'
import { normalizePath } from '@/site/routes.js'

/** Finds or adds a <head> element (meta, link) and returns it with the previous attribute value. */
function ensureHeadTag(selector, tag, attrs, key) {
  let node = document.head.querySelector(selector)
  const created = !node
  if (created) {
    node = document.createElement(tag)
    Object.entries(attrs).forEach(([name, value]) => node.setAttribute(name, value))
    document.head.append(node)
  }
  const previous = node.getAttribute(key)
  return { node, created, previous }
}

/**
 * Page description, canonical URL, Open Graph and structured data (SEO). The tab title is set by usePageTitle. An
 * effect sets them in the browser, so bots without JavaScript (e.g. a messenger link preview) do not see them;
 * this is a limitation of an app without server-side rendering. On unmount it restores the previous state.
 * - `description`, `type` (og:type, default "website"), `jsonLd` (schema.org object, optional),
 * - `image` (preview image URL, default DEFAULT_OG_IMAGE from lib/site-meta.js; without an image the image tags
 *   are not set).
 */
export function usePageMeta({ title, description, type = 'website', image = DEFAULT_OG_IMAGE, jsonLd }) {
  useEffect(() => {
    // Always SITE_URL, not the current host: a copy of the site at another address must not point to itself.
    const path = normalizePath(window.location.pathname)
    const url = `${SITE_URL}${path === '/index.html' || !path ? '/' : path}`
    const tags = [
      ensureHeadTag('meta[name="description"]', 'meta', { name: 'description' }, 'content'),
      ensureHeadTag('link[rel="canonical"]', 'link', { rel: 'canonical' }, 'href'),
      ensureHeadTag('meta[property="og:type"]', 'meta', { property: 'og:type' }, 'content'),
      ensureHeadTag('meta[property="og:title"]', 'meta', { property: 'og:title' }, 'content'),
      ensureHeadTag('meta[property="og:description"]', 'meta', { property: 'og:description' }, 'content'),
      ensureHeadTag('meta[property="og:url"]', 'meta', { property: 'og:url' }, 'content'),
    ]
    const values = [description, url, type, title, description, url]
    if (image) {
      const src = new URL(image, SITE_URL).href
      tags.push(
        ensureHeadTag('meta[property="og:image"]', 'meta', { property: 'og:image' }, 'content'),
        ensureHeadTag('meta[property="og:image:alt"]', 'meta', { property: 'og:image:alt' }, 'content'),
      )
      values.push(src, DEFAULT_OG_IMAGE_ALT)
    }
    tags.forEach(({ node }, index) => node.setAttribute(node.tagName === 'LINK' ? 'href' : 'content', values[index]))

    let script
    if (jsonLd) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify(jsonLd)
      document.head.append(script)
    }

    return () => {
      script?.remove()
      tags.forEach(({ node, created, previous }) => {
        if (created) node.remove()
        else node.setAttribute(node.tagName === 'LINK' ? 'href' : 'content', previous ?? '')
      })
    }
  }, [title, description, type, image, jsonLd])
}
