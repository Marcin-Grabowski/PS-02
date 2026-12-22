import { lazy, Suspense, useEffect } from 'react'
import { useNbsp } from '@/hooks/useNbsp.js'
import CookieConsent from '@/components/cookie/CookieConsent.jsx'
import Header from '@/site/sections/layout/Header.jsx'
import Footer from '@/site/sections/layout/Footer.jsx'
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
  LONG_COURSES_ROOT,
  SHORT_COURSES_PATH,
  isUnder,
  normalizePath,
} from '@/site/routes.js'

// Podstrony ładują się dopiero po wejściu na ich adres (osobne pliki JS), żeby pierwsza wizyta nie pobierała całego serwisu.
const Home = lazy(() => import('@/site/Home.jsx'))
const CoursePage = lazy(() => import('@/site/CoursePage.jsx'))
const AboutPage = lazy(() => import('@/site/About.jsx'))
const Admissions = lazy(() => import('@/site/Admissions.jsx'))
const Funding = lazy(() => import('@/site/Funding.jsx'))
const ForCompanies = lazy(() => import('@/site/ForCompanies.jsx'))
const CourseList = lazy(() => import('@/site/CourseList.jsx'))
const ShortCoursePage = lazy(() => import('@/site/ShortCoursePage.jsx'))
const Faculty = lazy(() => import('@/site/Faculty.jsx'))
const GraduateWork = lazy(() => import('@/site/GraduateWork.jsx'))
const ContactPage = lazy(() => import('@/site/ContactPage.jsx'))
const Blog = lazy(() => import('@/site/Blog.jsx'))
const PrivacyPolicy = lazy(() => import('@/site/PrivacyPolicy.jsx'))
const NotFound = lazy(() => import('@/site/NotFound.jsx'))
const Complaints = lazy(() => import('@/site/Complaints.jsx'))
const BlogArticle = lazy(() => import('@/site/BlogArticle.jsx'))
const PendingArticle = lazy(() => import('@/site/PendingPage.jsx').then((module) => ({ default: module.PendingArticle })))

// Podstrony statyczne: adres (bez ukośnika na końcu) → strona. Nowa podstrona to stała *_PATH w routes.js i wpis
// tutaj; vercel.json generuje `npm run sync:routes` (build sprawdza, czy jest aktualny).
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
 * Sekcje rysuje dopiero React (a podstrona doładowuje się leniwie), więc przy wejściu z innej strony
 * (np. /#contact) przeglądarka nie znajduje jeszcze celu kotwicy. Ten komponent leży w tym samym Suspense co
 * podstrona, więc montuje się dopiero, gdy jej sekcje są na stronie, i wtedy powtarza skok do kotwicy: replace,
 * a nie scrollIntoView, bo przenosi też punkt, od którego rusza klawisz Tab (WCAG 2.4.3), i nie dokłada wpisu
 * w historii. Po odświeżeniu i przy „Wstecz” nie skaczemy, żeby nie nadpisać pozycji, którą przywraca przeglądarka.
 */
function JumpToHash() {
  useEffect(() => {
    const { hash } = window.location
    const [navigation] = performance.getEntriesByType('navigation')
    if (hash && navigation?.type === 'navigate') window.location.replace(hash)
  }, [])
  return null
}

/**
 * Router i jedyna powłoka strony: <header> i <footer> leżą obok <main>, a nie w nim, żeby miały role
 * banner i contentinfo (WCAG 1.3.1 A, 2.4.1 A). Podstrona (folder site/) zwraca same sekcje i jest
 * bezpośrednim dzieckiem <main>, czego wymaga przypięte menu kotwic (AnchorNav).
 */
function App() {
  useNbsp()
  const { pathname } = window.location
  // Adresy z slugiem (kurs, artykuł) rozpoznaje po prefiksie, a sam slug sprawdza dopiero strona (i pokazuje 404),
  // dzięki czemu dane kursów i bloga nie trafiają do głównego pliku JS.
  const StaticPage = STATIC_PAGES[normalizePath(pathname)]
  const DynamicPage = isUnder(pathname, LONG_COURSES_ROOT) ? CoursePage
    : isUnder(pathname, SHORT_COURSES_PATH) ? ShortCoursePage
    : isUnder(pathname, BLOG_PATH) ? BlogArticle
    : undefined
  // Strona główna to tylko „/” (także jako /index.html) i /strona-glowna; każdy inny nieznany adres dostaje stronę 404.
  const isHome = ['', '/index.html', HOME_PATH].includes(normalizePath(pathname))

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
        <Suspense fallback={<div className="min-h-svh" aria-hidden="true" />}>
          {StaticPage ? <StaticPage /> : DynamicPage ? <DynamicPage pathname={pathname} /> : isHome ? <Home /> : <NotFound />}
          <JumpToHash />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default App
