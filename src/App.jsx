import { useEffect } from 'react'
import { useNbsp } from '@/hooks/useNbsp.js'
import CookieConsent from '@/components/cookie/CookieConsent.jsx'
import Header from '@/site/sections/layout/Header.jsx'
import Footer from '@/site/sections/layout/Footer.jsx'
import Home from '@/site/Home.jsx'
import CoursePage from '@/site/CoursePage.jsx'
import AboutPage from '@/site/About.jsx'
import Admissions from '@/site/Admissions.jsx'
import Funding from '@/site/Funding.jsx'
import ForCompanies from '@/site/ForCompanies.jsx'
import CourseList from '@/site/CourseList.jsx'
import ShortCoursePage from '@/site/ShortCoursePage.jsx'
import Faculty from '@/site/Faculty.jsx'
import GraduateWork from '@/site/GraduateWork.jsx'
import ContactPage from '@/site/ContactPage.jsx'
import Blog from '@/site/Blog.jsx'
import PrivacyPolicy from '@/site/PrivacyPolicy.jsx'
import NotFound from '@/site/NotFound.jsx'
import { PendingArticle } from '@/site/PendingPage.jsx'
import Complaints from '@/site/Complaints.jsx'
import BlogArticle from '@/site/BlogArticle.jsx'
import { findBlogArticle } from '@/site/blog-articles.js'
import { findLongCourse } from '@/site/long-courses.js'
import { findShortCourse } from '@/site/short-course-content.js'
import {
  ABOUT_PATH,
  ARTICLE_PENDING_PATH,
  BLOG_PATH,
  PRIVACY_PATH,
  COMPLAINTS_PATH,
  FOR_COMPANIES_PATH,
  FUNDING_PATH,
  FACULTY_PATH,
  CONTACT_PATH,
  GRADUATE_WORK_PATH,
  ADMISSIONS_PATH,
  HOME_PATH,
  SHORT_COURSES_PATH,
  normalizePath,
} from '@/site/routes.js'

// Podstrony statyczne: adres (bez ukośnika na końcu) → strona. Nowa podstrona to wpis w routes.js, jeden tutaj
// i jeden w vercel.json.
const STATIC_PAGES = {
  [ARTICLE_PENDING_PATH]: PendingArticle,
  [ADMISSIONS_PATH]: Admissions,
  [FUNDING_PATH]: Funding,
  [FOR_COMPANIES_PATH]: ForCompanies,
  [ABOUT_PATH]: AboutPage,
  [SHORT_COURSES_PATH]: CourseList,
  [FACULTY_PATH]: Faculty,
  [GRADUATE_WORK_PATH]: GraduateWork,
  [CONTACT_PATH]: ContactPage,
  [BLOG_PATH]: Blog,
  [PRIVACY_PATH]: PrivacyPolicy,
  [COMPLAINTS_PATH]: Complaints,
}

/**
 * Router i jedyna powłoka strony: <header> i <footer> leżą obok <main>, a nie w nim, żeby miały role
 * banner i contentinfo (WCAG 1.3.1 A, 2.4.1 A). Podstrona (folder site/) zwraca same sekcje i jest
 * bezpośrednim dzieckiem <main>, czego wymaga przypięte menu kotwic (AnchorNav).
 */
function App() {
  useNbsp()
  const { pathname } = window.location
  const course = findLongCourse(pathname)
  const shortCourse = findShortCourse(pathname)
  const StaticPage = STATIC_PAGES[normalizePath(pathname)]
  const article = findBlogArticle(pathname)
  // Strona główna to tylko „/” i /strona-glowna; każdy inny nieznany adres dostaje stronę 404.
  const isHome = ['', HOME_PATH].includes(normalizePath(pathname))

  // Sekcje rysuje dopiero React, więc przy wejściu z innej strony (np. /#contact) przeglądarka nie znajduje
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
      {/* Widoczny dopiero po wejściu klawiszem Tab (WCAG 2.4.1). */}
      <a
        href="#main"
        className="fixed top-4 left-4 z-60 -translate-y-24 rounded-lg border border-border bg-page px-4 py-3 text-body-md outline-none focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Przejdź do treści
      </a>
      {/* Przed nagłówkiem: klawiatura i czytnik trafiają na baner od razu. */}
      <CookieConsent />
      <Header />
      <main id="main" tabIndex={-1}>
        {course ? <CoursePage slug={course.slug} /> : shortCourse ? <ShortCoursePage slug={shortCourse.slug} /> : article ? <BlogArticle article={article} /> : StaticPage ? <StaticPage /> : isHome ? <Home /> : <NotFound />}
      </main>
      <Footer />
    </>
  )
}

export default App
