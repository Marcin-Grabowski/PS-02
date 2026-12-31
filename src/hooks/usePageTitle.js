import { useEffect } from 'react'
import { useServerHead } from '@/lib/head.js'

const SITE_NAME = 'Publishing School'

/**
 * Page tab title (WCAG 2.4.2 A): "<title> | Publishing School", the hook adds the suffix. An effect sets it, not a
 * React <title>, because that would add a second <title> next to the one in index.html (the home page title). On the
 * server (no effects) the title goes into the head collector.
 */
export function usePageTitle(title) {
  const serverHead = useServerHead()
  const fullTitle = `${title} | ${SITE_NAME}`
  if (serverHead) serverHead.title = fullTitle

  useEffect(() => {
    document.title = fullTitle
  }, [fullTitle])
}
