import { normalizePath, shortCoursePath } from '@/site/routes.js'

// A light index of the short courses that have their own page: as much as the page shell needs (header, menu, page
// selection), without the full content and images. The full course content is in short-course-content.js and extends
// these entries (slug, title and date are written only here). This keeps the content out of the main JS file.
// `date` is the YYYY-MM-DD of the first class, for picking the nearest course.
export const SHORT_COURSE_PAGES = [
  { slug: 'blender-3d-od-podstaw', title: 'Blender 3D od podstaw', date: '2027-01-09' },
  { slug: 'techniki-drukowania', title: 'Techniki drukowania', date: '2027-01-13' },
  { slug: 'indesign-zaawansowany', title: 'InDesign zaawansowany', date: '2027-01-15' },
  { slug: 'zarzadzanie-barwa', title: 'Zarządzanie barwą', date: '2027-01-16' },
]

/** The index entry of the course with the given `slug` (slug, title, date); throws when missing, so a typo shows at
   once. */
export const getShortCoursePage = (slug) => {
  const page = SHORT_COURSE_PAGES.find((entry) => entry.slug === slug)
  if (!page) throw new Error(`Brak kursu krótkiego „${slug}” w short-course-pages.js`)
  return page
}

/** The short course whose page is `pathname` (with or without a trailing slash), or undefined. */
export function findShortCourse(pathname) {
  const path = normalizePath(pathname)
  return SHORT_COURSE_PAGES.find(({ slug }) => path === shortCoursePath(slug))
}

/** The course with the earliest date (YYYY-MM-DD compares as text). */
export const NEAREST_SHORT_COURSE = [...SHORT_COURSE_PAGES].sort((a, b) => a.date.localeCompare(b.date))[0]

/** First day of classes as D.MM.YYYY, e.g. "9.01.2027". */
export const startLabel = ({ date }) => {
  const [year, month, day] = date.split('-')
  return `${Number(day)}.${month}.${year}`
}
