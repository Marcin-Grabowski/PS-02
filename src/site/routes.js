// Adresy podstron w jednym miejscu: strony, nagłówek, stopka i okruszki importują stąd, a nie z siebie nawzajem.
// Nowa podstrona to stała *_PATH tutaj i wpis w App.jsx; vercel.json powstaje z tych stałych (npm run sync:routes).
export const HOME_PATH = '/strona-glowna'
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
// Podstrona kursu krótkiego: /kursy-krotkie/<slug>.
export const shortCoursePath = (slug) => `${SHORT_COURSES_PATH}/${slug}`
// Artykuł bloga: /blog/<slug>.
export const blogPostPath = (slug) => `${BLOG_PATH}/${slug}`
// Katalog kursów rocznych (bez własnej strony, stąd nazwa bez końcówki _PATH: sync-vercel dopisuje reguły tylko dla *_PATH).
export const LONG_COURSES_ROOT = '/kursy-roczne'
export const longCoursePath = (slug) => `${LONG_COURSES_ROOT}/${slug}`

/** Adres bez ukośnika na końcu, żeby `/rekrutacja` i `/rekrutacja/` były tą samą stroną. */
export const normalizePath = (pathname) => pathname.replace(/\/$/, '')

/** Czy `pathname` leży pod katalogiem `root` (np. /blog/abc pod /blog); sam `root` nie. */
export const isUnder = (pathname, root) => normalizePath(pathname).startsWith(`${root}/`)
