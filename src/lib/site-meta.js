/**
 * Domyślne dane SEO serwisu w jednym miejscu (używa ich usePageMeta). Statyczny odpowiednik dla strony głównej
 * i robotów bez JavaScriptu jest w index.html: przy zmianie zmień oba.
 */

/**
 * Stały adres serwisu (bez ukośnika na końcu): canonical, Open Graph, dane strukturalne, sitemap.xml i robots.txt.
 * Domeny produkcyjnej jeszcze nie ma, więc to adres bety. Po zmianie: `npm run sync:routes` i adresy w index.html
 * (build to sprawdza). Plik nie ma importów, bo czyta go też Node (scripts/sync-vercel.mjs).
 */
export const SITE_URL = 'https://psone-mocha.vercel.app'

/** Obraz podglądu linku (Open Graph, Twitter): 1200×630 px, JPG lub PNG, plik w public/. */
export const DEFAULT_OG_IMAGE = '/og-image.jpg'

/** Tekst alternatywny obrazu podglądu (og:image:alt). */
export const DEFAULT_OG_IMAGE_ALT = 'Publishing School — szkoła grafiki komputerowej'
