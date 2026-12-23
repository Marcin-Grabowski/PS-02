import { usePageMeta } from '@/hooks/usePageMeta.js'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { PAGE_META } from '@/site/page-meta.js'

/**
 * Tab title, description, canonical and Open Graph of a page from site/page-meta.js. `fallback` ({ title,
 * description }) applies when the URL has no entry there (e.g. a newly added course).
 */
export function useSeo(path, fallback) {
  const { title, description } = { ...fallback, ...PAGE_META[path] }
  usePageTitle(title)
  usePageMeta({ title, description })
}
