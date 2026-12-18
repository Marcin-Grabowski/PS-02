// Adresy podstron w jednym miejscu: strony, nagłówek, stopka i okruszki importują stąd, a nie z siebie nawzajem.
// Nowa podstrona to wpis tutaj, w App.jsx i w vercel.json (tam nie da się użyć stałych).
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
export const COURSE_PENDING_PATH = `${SHORT_COURSES_PATH}/w-budowie`
export const ARTICLE_PENDING_PATH = `${BLOG_PATH}/w-budowie`
// Wzór podstrony kursu krótkiego; na razie jedyny kurs (Blender 3D od podstaw).
export const SHORT_COURSE_PATH = `${SHORT_COURSES_PATH}/blender-3d-od-podstaw`
// Artykuł bloga: /blog/<slug>.
export const blogPostPath = (slug) => `${BLOG_PATH}/${slug}`
export const longCoursePath = (slug) => `/kursy-roczne/${slug}`

/** Adres bez ukośnika na końcu, żeby `/rekrutacja` i `/rekrutacja/` były tą samą stroną. */
export const normalizePath = (pathname) => pathname.replace(/\/$/, '')
