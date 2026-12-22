import { useEffect } from 'react'
import { DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT } from '@/lib/site-meta.js'
import { HOME_PATH } from '@/site/routes.js'

/** Znajduje albo dokłada element <head> (meta, link) i zwraca go razem z poprzednią wartością atrybutu. */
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
 * Opis, adres kanoniczny, Open Graph i dane strukturalne podstrony (SEO). Tytuł karty ustawia usePageTitle.
 * Ustawia je efekt w przeglądarce, więc roboty bez JavaScriptu (np. podgląd linku w komunikatorze) ich nie widzą;
 * to ograniczenie aplikacji bez renderowania po stronie serwera. Przy odmontowaniu przywraca poprzedni stan.
 * - `description`, `type` (og:type, domyślnie „website”), `jsonLd` (obiekt schema.org, opcjonalny),
 * - `image` (adres obrazu podglądu, domyślnie DEFAULT_OG_IMAGE z lib/site-meta.js; bez obrazu tagów nie ma).
 */
export function usePageMeta({ title, description, type = 'website', image = DEFAULT_OG_IMAGE, jsonLd }) {
  useEffect(() => {
    // „/strona-glowna” to ta sama strona co „/”, więc adres kanoniczny ma jeden.
    const { origin, pathname } = window.location
    const url = `${origin}${pathname === HOME_PATH ? '/' : pathname}`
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
      const src = new URL(image, window.location.origin).href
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
