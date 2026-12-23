/**
 * Attributes of a link to a page that does not exist yet. Without `href` the element is not a link, so it gets the
 * ARIA disabled link pattern (as in breadcrumbs). The `aria-disabled:` variant in the element's classes styles the
 * state.
 * Usage: <a {...linkProps(href)}>; once the page exists, just pass `href`.
 */
export function linkProps(href) {
  return href ? { href } : { role: 'link', 'aria-disabled': 'true' }
}
