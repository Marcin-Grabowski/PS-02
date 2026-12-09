import Header from '@/site/sections/layout/Header.jsx'
import Footer from '@/site/sections/layout/Footer.jsx'
import Home from '@/site/Home.jsx'
import CoursePage from '@/site/CoursePage.jsx'
import Rekrutacja, { REKRUTACJA_PATH } from '@/site/Rekrutacja.jsx'
import { findLongCourse } from '@/site/long-courses.js'

/**
 * Router i jedyna powłoka strony: <header> i <footer> leżą obok <main>, a nie w nim, żeby miały role
 * banner i contentinfo (WCAG 1.3.1 A, 2.4.1 A). Podstrona (folder site/) zwraca same sekcje i jest
 * bezpośrednim dzieckiem <main>, czego wymaga przypięte menu kotwic (AnchorNav).
 */
function App() {
  const { pathname } = window.location
  const course = findLongCourse(pathname)
  const isRekrutacja = pathname.replace(/\/$/, '') === REKRUTACJA_PATH

  return (
    <>
      <Header />
      <main>
        {course ? <CoursePage slug={course.slug} /> : isRekrutacja ? <Rekrutacja /> : <Home />}
      </main>
      <Footer />
    </>
  )
}

export default App
