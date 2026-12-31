import { useEffect } from 'react'
import { addJsonLd, headTags, useServerHead } from '@/lib/head.js'
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/site-meta.js'
import { normalizePath } from '@/site/routes.js'

/** Finds or adds a <head> element (meta, link) and returns it with the previous attribute value. */
function ensureHeadTag(tag, keyName, key, valueName) {
  let node = document.head.querySelector(`${tag}[${keyName}="${key}"]`)
  const created = !node
  if (created) {
    node = document.createElement(tag)
    node.setAttribute(keyName, key)
    document.head.append(node)
  }
  const previous = node.getAttribute(valueName)
  return { node, created, previous }
}

// Always SITE_URL, not the current host: a copy of the site at another address must not point to itself.
const canonicalUrl = (pathname) => {
  const path = normalizePath(pathname)
  return `${SITE_URL}${path === '/index.html' || !path ? '/' : path}`
}

/**
 * Page description, canonical URL, Open Graph and structured data (SEO). The tab title is set by usePageTitle. In the
 * browser an effect sets them and restores the previous state on unmount; on the server they go into the head
 * collector, so bots without JavaScript get them on server-rendered pages.
 * - `description`, `type` (og:type, default "website"), `jsonLd` (schema.org object, optional),
 * - `image` (preview image URL, default DEFAULT_OG_IMAGE from lib/site-meta.js; without an image the image tags
 *   are not set).
 */
export function usePageMeta({ title, description, type = 'website', image = DEFAULT_OG_IMAGE, jsonLd }) {
  const serverHead = useServerHead()
  if (serverHead) {
    serverHead.meta = { title, description, type, image, url: canonicalUrl(serverHead.path) }
    if (jsonLd) serverHead.jsonLd.set('page', JSON.stringify(jsonLd))
  }

  useEffect(() => {
    const url = canonicalUrl(window.location.pathname)
    const tags = headTags({ title, description, type, image, url }).map(([tag, keyName, key, valueName, value]) => {
      const entry = ensureHeadTag(tag, keyName, key, valueName)
      entry.node.setAttribute(valueName, value)
      return { ...entry, valueName }
    })
    const removeJsonLd = jsonLd ? addJsonLd('page', JSON.stringify(jsonLd)) : undefined

    return () => {
      removeJsonLd?.()
      tags.forEach(({ node, created, previous, valueName }) => {
        if (created) node.remove()
        else node.setAttribute(valueName, previous ?? '')
      })
    }
  }, [title, description, type, image, jsonLd])
}
