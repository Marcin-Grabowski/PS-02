// Adresy podstron w jednym miejscu: strony, nagłówek, stopka i okruszki importują stąd, a nie z siebie nawzajem.
// Nowa podstrona to wpis tutaj, w App.jsx i w vercel.json (tam nie da się użyć stałych).
export const HOME_PATH = '/strona-glowna'
export const ABOUT_PATH = '/o-szkole'
export const REKRUTACJA_PATH = '/rekrutacja'
export const DOFINANSOWANIE_PATH = '/dofinansowanie'
export const DLA_FIRM_PATH = '/dla-firm'
export const KADRA_PATH = '/kadra'
export const PRACE_ABSOLWENTOW_PATH = '/prace-absolwentow'
export const KONTAKT_PATH = '/kontakt'
export const SHORT_COURSES_PATH = '/kursy-krotkie'
// Wzór podstrony kursu krótkiego; na razie jedyny kurs (Blender 3D od podstaw).
export const SHORT_COURSE_PATH = `${SHORT_COURSES_PATH}/blender-3d-od-podstaw`
export const longCoursePath = (slug) => `/kursy-roczne/${slug}`

/** Adres bez ukośnika na końcu, żeby `/rekrutacja` i `/rekrutacja/` były tą samą stroną. */
export const normalizePath = (pathname) => pathname.replace(/\/$/, '')
