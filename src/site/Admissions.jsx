import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import AdmissionsHero from '@/site/sections/hero/AdmissionsHero.jsx'
import AdmissionsHeroShadcn from '@/site/sections/hero/AdmissionsHeroShadcn.jsx'
import EnrollmentMethods from '@/site/sections/offer/EnrollmentMethods.jsx'
import FundingSteps from '@/site/sections/offer/FundingSteps.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import LongCourses from '@/site/sections/content/LongCourses.jsx'
import Faq from '@/site/sections/content/Faq.jsx'
import Contact from '@/site/sections/contact/Contact.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { ENROLLMENT_SEASON } from '@/site/enrollment.js'
import { ADMISSIONS_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Nowa wersja hero (Figma: Centered trust, wzorzec shadcnblocks hero7). `false` przywraca poprzednią;
// oba pliki zostają.
const SHADCN_HERO = true

const BREADCRUMB = [
  { label: 'Rekrutacja', href: ADMISSIONS_PATH },
]

// CTA final i Annual courses to sekcje ze strony głównej (CtaFinal, LongCourses) z tekstem z Figmy dla tej
// podstrony. Oba przyciski prowadzą do sekcji niżej na tej samej stronie: „Zapytaj o kurs” do formularza,
// „Zobacz kursy roczne” do programów kierunków rocznych.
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

// Figma: Section / Text + accordion. Pytania i odpowiedzi 1 oraz lead są z makiety; odpowiedzi 2–4 makieta
// zostawia puste, więc są z copy-decku (Pytania przed zapisem: górna granica wieku, Online czy w Krakowie,
// lista rezerwowa).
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
 * Podstrona Rekrutacja (Figma), wszystkie sekcje ze szkicu: okruszki, Hero, EnrollmentMethods,
 * FundingSteps, CtaFinal, LongCourses, Faq i Contact (z oceną Google i przyciskiem telefonu).
 * Tytuł karty (WCAG 2.4.2 A) ustawia usePageTitle.
 */
export default function Admissions() {
  usePageTitle('Rekrutacja i zapisy')

  return (
    <>
      {/* Nowe hero ma okruszki w środku (i wypełnia cały ekran), poprzednie dostaje je osobno. */}
      {SHADCN_HERO ? (
      <AdmissionsHeroShadcn breadcrumb={BREADCRUMB} />
      ) : (
        <>
          <PageBreadcrumb items={BREADCRUMB} />
          <AdmissionsHero />
        </>
      )}
      <EnrollmentMethods tabsSurface="light" mobileSelect mobileStart />
      <FundingSteps mobileStart />
      <CtaFinal {...CTA} />
      {/* Figma: padding góra i dół 48 px (nad sekcją jest CTA, a nie sąsiad wymagający 96), nagłówek w stylu h2/medium. */}
      <LongCourses {...ANNUAL_COURSES} className="lg:py-12" titleClassName="font-medium" />
      <Faq {...FAQ} />
      <Contact showRating />
    </>
  )
}
