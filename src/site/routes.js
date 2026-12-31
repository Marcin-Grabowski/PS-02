// Page URLs in one place: pages, header, footer and breadcrumbs import from here, not from each other. A new page is a
// *_PATH constant here and an entry in App.jsx; vercel.json is generated from these constants (npm run sync:routes).
export const HOME_PATH = '/'
export const ABOUT_PATH = '/o-szkole'
export const ADMISSIONS_PATH = '/rekrutacja'
export const FUNDING_PATH = '/dofinansowanie'
export const FOR_COMPANIES_PATH = '/dla-firm'
export const FACULTY_PATH = '/kadra'
export const GRADUATE_WORK_PATH = '/prace-absolwentow'
export const CONTACT_PATH = '/kontakt'
export const BLOG_PATH = '/blog'
export const PRIVACY_PATH = '/polityka-prywatnosci'
export const COMPLAINTS_PATH = '/procedura-reklamacyjna'
export const SHORT_COURSES_PATH = '/kursy-krotkie'
export const ARTICLE_PENDING_PATH = `${BLOG_PATH}/w-budowie`
// Short course page: /kursy-krotkie/<slug>.
export const shortCoursePath = (slug) => `${SHORT_COURSES_PATH}/${slug}`
// Blog article: /blog/<slug>.
export const blogPostPath = (slug) => `${BLOG_PATH}/${slug}`
// The annual courses directory (no page of its own, hence no _PATH suffix: sync-vercel adds rules only for *_PATH).
export const LONG_COURSES_ROOT = '/kursy-roczne'
export const longCoursePath = (slug) => `${LONG_COURSES_ROOT}/${slug}`

// Pages rendered on the server (api/ssr.js); vercel.json sends them there (npm run sync:routes).
export const SSR_PATHS = [ABOUT_PATH]

/** The URL without a trailing slash, so that `/rekrutacja` and `/rekrutacja/` are the same page. */
export const normalizePath = (pathname) => pathname.replace(/\/$/, '')

/** Whether `pathname` is under the `root` directory (e.g. /blog/abc under /blog); `root` itself is not. */
export const isUnder = (pathname, root) => normalizePath(pathname).startsWith(`${root}/`)
