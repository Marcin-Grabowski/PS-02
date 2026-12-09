import { useEffect } from 'react'

/**
 * Tytuł karty podstrony (WCAG 2.4.2 A). Ustawia go efekt, a nie <title> z Reacta, bo ten dokładałby drugi
 * <title> obok tego z index.html (tytuł strony głównej).
 */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title
  }, [title])
}
