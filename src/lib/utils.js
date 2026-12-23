import { createCn } from 'cn/config'

// Custom text sizes from tokens.css. Without this list cn() takes e.g. text-h2 for a color and drops it when
// text-foreground stands next to it. A new --text-* token must be added here.
export const cn = createCn({
  extend: { theme: { text: ['h1', 'h2', 'h3', 'h4', 'subtitle', 'body-md', 'body-sm'] } },
})
