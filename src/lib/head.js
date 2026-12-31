import { createContext, useContext } from 'react'
import { DEFAULT_OG_IMAGE_ALT, SITE_URL } from './site-meta.js'

/**
 * Page <head> data, shared by the browser and the server. In the browser the SEO hooks write to document.head. On the
 * server there is no document and effects do not run, so the hooks write into this collector during rendering
 * (entry-server.jsx provides it and builds the HTML from it). In the browser the context is null.
 */
export const HeadContext = createContext(null)
export const useServerHead = () => useContext(HeadContext)

/** Meta and link tags of a page: [element, key attribute, key, value attribute, value]. */
export function headTags({ title, description, type, image, url, socialUrl = url, socialOrigin = SITE_URL }) {
  const tags = [
    ['meta', 'name', 'description', 'content', description],
    ['link', 'rel', 'canonical', 'href', url],
    ['meta', 'property', 'og:type', 'content', type],
    ['meta', 'property', 'og:title', 'content', title],
    ['meta', 'property', 'og:description', 'content', description],
    ['meta', 'property', 'og:url', 'content', socialUrl],
  ]
  if (image) {
    tags.push(
      ['meta', 'property', 'og:image', 'content', new URL(image, socialOrigin).href],
      ['meta', 'property', 'og:image:alt', 'content', DEFAULT_OG_IMAGE_ALT],
    )
  }
  return tags
}

/**
 * Adds structured data to <head> and returns the cleanup. `key` identifies the block, so the one already sent by the
 * server is replaced, not duplicated.
 */
export function addJsonLd(key, json) {
  document.head.querySelector(`script[data-ld="${key}"]`)?.remove()
  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.dataset.ld = key
  script.textContent = json
  document.head.append(script)
  return () => script.remove()
}
