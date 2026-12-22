import { usePageMeta } from '@/hooks/usePageMeta.js'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { PAGE_META } from '@/site/page-meta.js'

/**
 * Tytuł karty, opis, canonical i Open Graph podstrony z site/page-meta.js. `fallback` ({ title, description })
 * obowiązuje, gdy adres nie ma tam wpisu (np. nowo dodany kurs).
 */
export function useSeo(path, fallback) {
  const { title, description } = { ...fallback, ...PAGE_META[path] }
  usePageTitle(title)
  usePageMeta({ title, description })
}
