/**
 * Domyślne dane SEO serwisu w jednym miejscu (używa ich usePageMeta). Statyczny odpowiednik dla strony głównej
 * i robotów bez JavaScriptu jest w index.html: przy zmianie zmień oba.
 */

/** Obraz podglądu linku (Open Graph, Twitter): 1200×630 px, PNG lub JPG, plik w public/. Wpisz ścieżkę, np. '/og-image.png'. */
export const DEFAULT_OG_IMAGE = null // TODO: dodać public/og-image.png (1200×630)

/** Tekst alternatywny obrazu podglądu (og:image:alt). */
export const DEFAULT_OG_IMAGE_ALT = 'Publishing School — kursy grafiki komputerowej online i w Krakowie'
