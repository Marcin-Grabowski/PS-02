/**
 * The site's default SEO data in one place (used by usePageMeta). The static counterpart for the home page and
 * bots without JavaScript is in index.html: when changing one, change both.
 */

/**
 * The site's permanent address (no trailing slash): canonical, Open Graph, structured data, sitemap.xml and
 * robots.txt. There is no production domain yet, so this is the beta address. After changing it: `npm run
 * sync:routes` and the URLs in index.html (the build checks this). The file has no imports, because Node reads it
 * too (scripts/sync-vercel.mjs).
 */
export const SITE_URL = 'https://psone-mocha.vercel.app'

/** Link preview image (Open Graph, Twitter): 1200×630 px, JPG or PNG, a file in public/. */
export const DEFAULT_OG_IMAGE = '/og-image.jpg'

/** Alternative text of the preview image (og:image:alt). */
export const DEFAULT_OG_IMAGE_ALT = 'Publishing School — szkoła grafiki komputerowej'
