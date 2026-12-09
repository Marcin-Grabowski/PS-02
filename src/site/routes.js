// Adresy podstron w jednym miejscu: strony, nagłówek, stopka i okruszki importują stąd, a nie z siebie nawzajem.
// Nowa podstrona to wpis tutaj, w App.jsx i w vercel.json (tam nie da się użyć stałych).
export const HOME_PATH = '/strona-glowna'
export const ABOUT_PATH = '/o-szkole'
export const REKRUTACJA_PATH = '/rekrutacja'
export const longCoursePath = (slug) => `/kursy-roczne/${slug}`

/** Adres bez ukośnika na końcu, żeby `/rekrutacja` i `/rekrutacja/` były tą samą stroną. */
export const normalizePath = (pathname) => pathname.replace(/\/$/, '')
