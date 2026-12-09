// Podstrony kursów rocznych: jedno źródło adresów dla kart, stopki i routingu w App.jsx, żeby link
// nigdy nie wskazywał adresu, którego App nie rozpoznaje.
export const LONG_COURSE_PAGES = [
  {
    slug: 'grafika-3d',
    title: 'Grafika 3D',
    lead: 'Zbudujesz trójwymiarową scenę i pokażesz ją w ruchu. Podczas pracy w Blenderze i Mayi poznasz techniki modelowania i animacji wykorzystywane w grach, filmie i wizualizacjach architektonicznych.',
  },
  {
    slug: 'grafika-dtp',
    title: 'Grafika DTP',
    lead: 'Złożysz własny katalog w InDesignie i przygotujesz go do druku. Połączysz tekst, zdjęcia opracowane w Photoshopie i ilustracje z Illustratora w spójną publikację.',
  },
  {
    slug: 'web-designer-ui-ux',
    title: 'Web Designer UI/UX',
    lead: 'Zbadasz potrzeby użytkowników i na tej podstawie zaprojektujesz interfejs w Figmie. Nauczysz się budować strony w Webflow i WordPressie oraz pisać HTML i CSS. Gotowe projekty wykorzystasz w portfolio.',
  },
  {
    slug: 'graphic-designer',
    title: 'Graphic Designer',
    lead: 'Zaprojektujesz serię reklam do internetu i druku. Przygotujesz grafiki w Photoshopie i Illustratorze, napiszesz do nich teksty i dodasz ruch w After Effects. Z tych materiałów złożysz zestaw do mediów społecznościowych.',
  },
]

export const longCoursePath = (slug) => `/kursy-roczne/${slug}`

export const getLongCourse = (slug) => LONG_COURSE_PAGES.find((course) => course.slug === slug)

/** Kurs, którego podstroną jest `pathname` (z ukośnikiem na końcu lub bez), albo undefined. */
export function findLongCourse(pathname) {
  const path = pathname.replace(/\/$/, '')
  return LONG_COURSE_PAGES.find(({ slug }) => path === longCoursePath(slug))
}
