/**
 * Atrybuty linku do strony, której jeszcze nie ma. Bez `href` element nie jest linkiem, więc dostaje wzorzec
 * ARIA wyłączonego linku (jak w okruszkach). Wygląd stanu daje wariant `aria-disabled:` w klasach elementu.
 * Użycie: <a {...linkProps(href)}>; gdy strona powstanie, wystarczy podać `href`.
 */
export function linkProps(href) {
  return href ? { href } : { role: 'link', 'aria-disabled': 'true' }
}
