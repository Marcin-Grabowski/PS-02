import { createCn } from 'cn/config'

// Własne rozmiary tekstu z tokens.css. Bez tej listy cn() bierze np. text-h2 za kolor i usuwa go,
// gdy obok stoi text-foreground. Nowy token --text-* trzeba dopisać tutaj.
export const cn = createCn({
  extend: { theme: { text: ['h1', 'h2', 'h3', 'h4', 'subtitle', 'body-md', 'body-sm'] } },
})
