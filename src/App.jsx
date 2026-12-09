import Header from '@/site/sections/Header.jsx'
import Footer from '@/site/sections/Footer.jsx'
import Home from '@/site/Home.jsx'
import CoursePage from '@/site/CoursePage.jsx'
import { findLongCourse } from '@/site/long-courses.js'

/**
 * Router i jedyna powłoka strony: <header> i <footer> leżą obok <main>, a nie w nim, żeby miały role
 * banner i contentinfo (WCAG 1.3.1 A, 2.4.1 A). Podstrona (folder site/) zwraca same sekcje i jest
 * bezpośrednim dzieckiem <main>, czego wymaga przypięte menu kotwic (AnchorNav).
 */
function App() {
  const course = findLongCourse(window.location.pathname)

  return (
    <>
      <Header />
      <main>{course ? <CoursePage slug={course.slug} /> : <Home />}</main>
      <Footer />
    </>
  )
}

export default App
