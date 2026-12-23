import AdmissionsHero from '@/site/sections/hero/AdmissionsHero.jsx'
import EnrollmentMethods from '@/site/sections/offer/EnrollmentMethods.jsx'
import FundingSteps from '@/site/sections/offer/FundingSteps.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import LongCourses from '@/site/sections/content/LongCourses.jsx'
import Faq from '@/site/sections/content/Faq.jsx'
import Contact from '@/site/sections/contact/Contact.jsx'
import { useSeo } from '@/hooks/useSeo.js'
import { ENROLLMENT_SEASON } from '@/site/enrollment.js'
import { ADMISSIONS_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

const BREADCRUMB = [
  { label: 'Rekrutacja', href: ADMISSIONS_PATH },
]

// CTA final and Annual courses are the home page sections (CtaFinal, LongCourses) with this page's Figma copy. Both
// buttons lead to sections further down the same page: "Zapytaj o kurs" to the form, "Zobacz kursy roczne" to the
// annual programs.
const CTA = {
  title: 'Masz pytania o zapis?',
  description: 'Zadzwoń albo napisz. Telefon odbieramy codziennie od 9:00 do 20:00.',
  primary: { label: CTA_LABELS.askCourse, href: '#contact' },
  secondary: { label: CTA_LABELS.viewAnnual, href: '#long-courses' },
}

const ANNUAL_COURSES = {
  title: 'Programy kierunków rocznych',
  description:
    `Trwa nabór na kursy roczne ${ENROLLMENT_SEASON}: Grafika 3D, Web Designer UI/UX, Grafika DTP i Graphic Designer. Sprawdź program, wybierz formę nauki i wyślij zgłoszenie.`,
}

// Figma: Section / Text + accordion. Question and answer 1 and the lead are from the mockup; the mockup leaves answers
// 2–4 empty, so they come from the copy deck (Pytania przed zapisem: upper age limit, online or in Kraków, waiting
// list).
const FAQ = {
  title: 'Pytania o zapisy na kurs',
  description:
    'Odpowiedzi pomagają przygotować zgłoszenie i wybrać odpowiedni poziom. Informacje ogólne. O przyznaniu dofinansowania decyduje urząd pracy.',
  items: [
    {
      question: 'Czy muszę mieć doświadczenie w grafice?',
      answer: 'Nie. Kierunkowych programów graficznych uczymy od podstaw.',
    },
    {
      question: 'Czy obowiązuje górna granica wieku?',
      answer: 'Nie. Uczymy dorosłych w każdym wieku.',
    },
    {
      question: 'Czy każdy kurs odbywa się online i w Krakowie?',
      answer:
        'Kursy roczne odbywają się online na żywo albo w Krakowie. W obu formach uczysz się z prowadzącym, a cena jest ta sama. Nie każdy kurs krótki ma obie formy, więc sprawdź to przy terminie.',
    },
    {
      question: 'Co zrobić, gdy nie ma aktualnego terminu?',
      answer:
        'Zapisz się na listę rezerwową przy kursie albo napisz do sekretariatu. Damy znać, gdy pojawi się nowy termin.',
    },
  ],
}

/**
 * The Rekrutacja page (Figma), all sections from the outline: breadcrumbs, Hero, EnrollmentMethods, FundingSteps,
 * CtaFinal, LongCourses, Faq and Contact (with the Google rating and a phone button). The tab title (WCAG 2.4.2 A)
 * is set by useSeo (copy in page-meta.js).
 */
export default function Admissions() {
  useSeo(ADMISSIONS_PATH)

  return (
    <>
      <AdmissionsHero breadcrumb={BREADCRUMB} />
      <EnrollmentMethods tabsSurface="light" mobileSelect mobileStart />
      <FundingSteps mobileStart />
      <CtaFinal {...CTA} />
      {/* Figma: 48 px top and bottom padding (a CTA is above, not a neighbor needing 96), heading in h2/medium
          style. */}
      <LongCourses {...ANNUAL_COURSES} className="lg:py-12" titleClassName="font-medium" />
      <Faq {...FAQ} />
      <Contact showRating />
    </>
  )
}
