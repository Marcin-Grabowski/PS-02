import Header from '@/site/sections/layout/Header.jsx'
import Footer from '@/site/sections/layout/Footer.jsx'
import Home from '@/site/Home.jsx'
import CoursePage from '@/site/CoursePage.jsx'
import AboutPage from '@/site/About.jsx'
import Rekrutacja from '@/site/Rekrutacja.jsx'
import CourseList from '@/site/CourseList.jsx'
import ShortCoursePage from '@/site/ShortCoursePage.jsx'
import { findLongCourse } from '@/site/long-courses.js'
import {
  ABOUT_PATH,
  REKRUTACJA_PATH,
  SHORT_COURSE_PATH,
  SHORT_COURSES_PATH,
  normalizePath,
} from '@/site/routes.js'

// Podstrony statyczne: adres (bez ukośnika na końcu) → strona. Nowa podstrona to wpis w routes.js, jeden tutaj
// i jeden w vercel.json.
const STATIC_PAGES = {
  [REKRUTACJA_PATH]: Rekrutacja,
  [ABOUT_PATH]: AboutPage,
  [SHORT_COURSES_PATH]: CourseList,
  [SHORT_COURSE_PATH]: ShortCoursePage,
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
