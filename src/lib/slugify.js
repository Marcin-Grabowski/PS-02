// Adres kotwicy z polskiego tytułu: „Czy warto uczyć się?” → „czy-warto-uczyc-sie”.
export const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
