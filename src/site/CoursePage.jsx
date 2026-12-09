import { useEffect } from 'react'
import PageBreadcrumb from '@/site/sections/PageBreadcrumb.jsx'
import CourseHero from '@/site/sections/CourseHero.jsx'
import CourseSocialProof from '@/site/sections/CourseSocialProof.jsx'
import CourseAnchorNav from '@/site/sections/CourseAnchorNav.jsx'
import CourseAudience from '@/site/sections/CourseAudience.jsx'
import CourseLearn from '@/site/sections/CourseLearn.jsx'
import CourseCareerPaths from '@/site/sections/CourseCareerPaths.jsx'
import { getLongCourse, longCoursePath } from '@/site/long-courses.js'

/**
 * Wzór podstrony kursu rocznego (Figma): jedna strona dla wszystkich czterech kursów, bo treść sekcji jest
 * na razie wspólna (zmienia się tylko nazwa kursu). Gdy któryś kurs dostanie własny układ lub treść,
 * dostaje własny plik w site/ i wpis w App.jsx. Wzór zwraca same sekcje (bez <main>), a okruszki są
 * pierwszym elementem strony, jak w Figmie.
 * Tytuł karty (WCAG 2.4.2 A) ustawia efekt, a nie <title> z Reacta, bo ten dokładałby drugi <title> obok
 * tego z index.html. Gdy tytuł będzie potrzebny na drugiej podstronie innego typu, wyciągnąć hook.
 */
export default function CoursePage({ slug }) {
  const { title } = getLongCourse(slug)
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
      <PageBreadcrumb items={breadcrumb} />
      <CourseHero title={title} />
      <CourseSocialProof />
      <CourseAnchorNav />
      <CourseAudience title={title} />
      <CourseLearn />
      <CourseCareerPaths />
    </>
  )
}
