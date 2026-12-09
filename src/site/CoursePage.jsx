import { useEffect } from 'react'
import CourseIntro from '@/site/course/CourseIntro.jsx'
import CourseAnchorNav from '@/site/sections/layout/CourseAnchorNav.jsx'
import CourseContent from '@/site/course/CourseContent.jsx'
import CourseOffer from '@/site/course/CourseOffer.jsx'
import { getLongCourse, longCoursePath } from '@/site/long-courses.js'

/**
 * Wzór podstrony kursu rocznego (Figma): jedna strona dla wszystkich czterech kursów, z osobnym tytułem i wprowadzeniem dla każdego kursu. Gdy któryś kurs dostanie własny układ lub treść,
 * dostaje własny plik w site/ i wpis w App.jsx. Wzór składa się z trzech bloków (folder course/) i menu
 * kotwic między pierwszym a drugim. Menu zostaje poza blokami, bo jako przypięte (sticky) musi być
 * bezpośrednim dzieckiem <main>; bloki są fragmentami, więc tego nie zmieniają. Wzór zwraca same
 * sekcje (bez <main>), a okruszki są pierwszym elementem strony, jak w Figmie.
 * Tytuł karty (WCAG 2.4.2 A) ustawia efekt, a nie <title> z Reacta, bo ten dokładałby drugi <title> obok
 * tego z index.html. Gdy tytuł będzie potrzebny na drugiej podstronie innego typu, wyciągnąć hook.
 */
export default function CoursePage({ slug }) {
  const { title, lead } = getLongCourse(slug)
  useEffect(() => {
    document.title = `${title} — kurs roczny | Publishing School`
  }, [title])
  const breadcrumb = [
    { label: 'Strona główna', href: '/strona-glowna' },
    // Strona „Kursy roczne” jeszcze nie istnieje: element jest nieaktywny (disabled) na pokaz.
    { label: 'Kursy roczne', disabled: true },
    { label: title, href: longCoursePath(slug) },
  ]

  return (
    <>
      <CourseIntro title={title} lead={lead} breadcrumb={breadcrumb} />
      <CourseAnchorNav />
      <CourseContent title={title} />
      <CourseOffer title={title} />
    </>
  )
}
