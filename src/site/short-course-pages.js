import { normalizePath, shortCoursePath } from '@/site/routes.js'

// Lekki indeks kursów krótkich, które mają własną podstronę: tyle, ile potrzebuje powłoka strony (nagłówek, menu,
// wybór podstrony), bez pełnej treści i zdjęć. Pełna treść kursu jest w short-course-content.js i rozszerza te
// wpisy (slug, tytuł i termin są zapisane tylko tutaj). Dzięki temu treść nie trafia do głównego pliku JS.
// `date` to RRRR-MM-DD pierwszych zajęć, do wyboru najbliższego kursu.
export const SHORT_COURSE_PAGES = [
  { slug: 'blender-3d-od-podstaw', title: 'Blender 3D od podstaw', date: '2027-01-09' },
  { slug: 'techniki-drukowania', title: 'Techniki drukowania', date: '2027-01-13' },
  { slug: 'indesign-zaawansowany', title: 'InDesign zaawansowany', date: '2027-01-15' },
  { slug: 'zarzadzanie-barwa', title: 'Zarządzanie barwą', date: '2027-01-16' },
]

/** Wpis indeksu kursu o danym `slug` (slug, title, date); rzuca błąd, gdy go nie ma, żeby literówka wyszła od razu. */
export const getShortCoursePage = (slug) => {
  const page = SHORT_COURSE_PAGES.find((entry) => entry.slug === slug)
  if (!page) throw new Error(`Brak kursu krótkiego „${slug}” w short-course-pages.js`)
  return page
}

/** Kurs krótki, którego podstroną jest `pathname` (z ukośnikiem na końcu lub bez), albo undefined. */
export function findShortCourse(pathname) {
  const path = normalizePath(pathname)
  return SHORT_COURSE_PAGES.find(({ slug }) => path === shortCoursePath(slug))
}

/** Kurs z najwcześniejszym terminem (RRRR-MM-DD porównuje się jako tekst). */
export const NEAREST_SHORT_COURSE = [...SHORT_COURSE_PAGES].sort((a, b) => a.date.localeCompare(b.date))[0]

/** Pierwszy dzień zajęć jako D.MM.RRRR, np. „9.01.2027”. */
export const startLabel = ({ date }) => {
  const [year, month, day] = date.split('-')
  return `${Number(day)}.${month}.${year}`
}
