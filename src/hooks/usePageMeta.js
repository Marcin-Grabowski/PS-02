import { useEffect } from 'react'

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
 * - `description`, `type` (og:type, domyślnie „website”), `jsonLd` (obiekt schema.org, opcjonalny).
 */
export function usePageMeta({ title, description, type = 'website', jsonLd }) {
  useEffect(() => {
    const url = `${window.location.origin}${window.location.pathname}`
    const tags = [
      ensureHeadTag('meta[name="description"]', 'meta', { name: 'description' }, 'content'),
      ensureHeadTag('link[rel="canonical"]', 'link', { rel: 'canonical' }, 'href'),
      ensureHeadTag('meta[property="og:type"]', 'meta', { property: 'og:type' }, 'content'),
      ensureHeadTag('meta[property="og:title"]', 'meta', { property: 'og:title' }, 'content'),
      ensureHeadTag('meta[property="og:description"]', 'meta', { property: 'og:description' }, 'content'),
      ensureHeadTag('meta[property="og:url"]', 'meta', { property: 'og:url' }, 'content'),
    ]
    const values = [description, url, type, title, description, url]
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
  }, [title, description, type, jsonLd])
}
