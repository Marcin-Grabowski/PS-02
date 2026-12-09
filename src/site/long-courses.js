// Podstrony kursów rocznych: jedno źródło adresów dla kart, stopki i routingu w App.jsx, żeby link
// nigdy nie wskazywał adresu, którego App nie rozpoznaje.
export const LONG_COURSE_PAGES = [
  { slug: 'grafika-3d', title: 'Grafika 3D' },
  { slug: 'grafika-dtp', title: 'Grafika DTP' },
  { slug: 'web-designer-ui-ux', title: 'Web Designer UI/UX' },
  { slug: 'graphic-designer', title: 'Graphic Designer' },
]

export const longCoursePath = (slug) => `/kursy-roczne/${slug}`

export const getLongCourse = (slug) => LONG_COURSE_PAGES.find((course) => course.slug === slug)

/** Kurs, którego podstroną jest `pathname` (z ukośnikiem na końcu lub bez), albo undefined. */
export function findLongCourse(pathname) {
  const path = pathname.replace(/\/$/, '')
  return LONG_COURSE_PAGES.find(({ slug }) => path === longCoursePath(slug))
}
