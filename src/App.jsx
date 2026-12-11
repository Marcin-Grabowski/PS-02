import { useEffect } from 'react'
import Header from '@/site/sections/layout/Header.jsx'
import Footer from '@/site/sections/layout/Footer.jsx'
import Home from '@/site/Home.jsx'
import CoursePage from '@/site/CoursePage.jsx'
import AboutPage from '@/site/About.jsx'
import Rekrutacja from '@/site/Rekrutacja.jsx'
import Dofinansowanie from '@/site/Dofinansowanie.jsx'
import DlaFirm from '@/site/DlaFirm.jsx'
import CourseList from '@/site/CourseList.jsx'
import ShortCoursePage from '@/site/ShortCoursePage.jsx'
import Kadra from '@/site/Kadra.jsx'
import PraceAbsolwentow from '@/site/PraceAbsolwentow.jsx'
import Kontakt from '@/site/Kontakt.jsx'
import { findLongCourse } from '@/site/long-courses.js'
import {
  ABOUT_PATH,
  DLA_FIRM_PATH,
  DOFINANSOWANIE_PATH,
  KADRA_PATH,
  KONTAKT_PATH,
  PRACE_ABSOLWENTOW_PATH,
  REKRUTACJA_PATH,
  SHORT_COURSE_PATH,
  SHORT_COURSES_PATH,
  normalizePath,
} from '@/site/routes.js'

// Podstrony statyczne: adres (bez ukośnika na końcu) → strona. Nowa podstrona to wpis w routes.js, jeden tutaj
// i jeden w vercel.json.
const STATIC_PAGES = {
  [REKRUTACJA_PATH]: Rekrutacja,
  [DOFINANSOWANIE_PATH]: Dofinansowanie,
  [DLA_FIRM_PATH]: DlaFirm,
  [ABOUT_PATH]: AboutPage,
  [SHORT_COURSES_PATH]: CourseList,
  [SHORT_COURSE_PATH]: ShortCoursePage,
  [KADRA_PATH]: Kadra,
  [PRACE_ABSOLWENTOW_PATH]: PraceAbsolwentow,
  [KONTAKT_PATH]: Kontakt,
}

/**
 * Router i jedyna powłoka strony: <header> i <footer> leżą obok <main>, a nie w nim, żeby miały role
 * banner i contentinfo (WCAG 1.3.1 A, 2.4.1 A). Podstrona (folder site/) zwraca same sekcje i jest
 * bezpośrednim dzieckiem <main>, czego wymaga przypięte menu kotwic (AnchorNav).
 */
function App() {
  const { pathname } = window.location
  const course = findLongCourse(pathname)
  const StaticPage = STATIC_PAGES[normalizePath(pathname)]

  // Sekcje rysuje dopiero React, więc przy wejściu z innej strony (np. /#kontakt) przeglądarka nie znajduje
  // jeszcze celu kotwicy. Po pierwszym renderze powtarzamy skok do niej: replace, a nie scrollIntoView, bo
  // przenosi też punkt, od którego rusza klawisz Tab (WCAG 2.4.3), i nie dokłada wpisu w historii. Po
  // odświeżeniu i przy „Wstecz” nie skaczemy, żeby nie nadpisać pozycji, którą przywraca przeglądarka.
  useEffect(() => {
    const { hash } = window.location
    const [navigation] = performance.getEntriesByType('navigation')
    if (hash && navigation?.type === 'navigate') window.location.replace(hash)
  }, [])

  return (
    <>
      <Header />
      <main>
        {course ? <CoursePage slug={course.slug} /> : StaticPage ? <StaticPage /> : <Home />}
      </main>
      <Footer />
    </>
  )
}

export default App
