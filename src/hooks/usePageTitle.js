import { useEffect } from 'react'

const SITE_NAME = 'Publishing School'

/**
 * Page tab title (WCAG 2.4.2 A): "<title> | Publishing School", the hook adds the suffix. An effect sets it, not a
 * React <title>, because that would add a second <title> next to the one in index.html (the home page title).
 */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} | ${SITE_NAME}`
  }, [title])
}
