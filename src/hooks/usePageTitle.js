import { useEffect } from 'react'

const SITE_NAME = 'Publishing School'

/**
 * Tytuł karty podstrony (WCAG 2.4.2 A): „<title> | Publishing School”, sufiks dokłada hook. Ustawia go efekt,
 * a nie <title> z Reacta, bo ten dokładałby drugi <title> obok tego z index.html (tytuł strony głównej).
 */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} | ${SITE_NAME}`
  }, [title])
}
