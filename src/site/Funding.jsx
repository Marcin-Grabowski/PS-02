import FundingHero from '@/site/sections/hero/FundingHero.jsx'
import FundingPaths from '@/site/sections/offer/FundingPaths.jsx'
import FundingSteps from '@/site/sections/offer/FundingSteps.jsx'
import SchoolRegisters from '@/site/sections/content/SchoolRegisters.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import Faq from '@/site/sections/content/Faq.jsx'
import Contact from '@/site/sections/contact/Contact.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { FUNDING_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

const BREADCRUMB = [
  { label: 'Dofinansowanie', href: FUNDING_PATH },
]

// Figma: Section / CTA final. „Zobacz kursy” prowadzi tam, gdzie „Kursy” w nagłówku strony.
const CTA = {
  title: 'Nie wiesz, które dofinansowanie wybrać?',
  description: 'Zadzwoń albo napisz. Telefon odbieramy codziennie od 9:00 do 20:00.',
  primary: { label: CTA_LABELS.askFunding, href: '#contact' },
  secondary: { label: 'Zobacz kursy', href: '/#long-courses' },
}

// Figma: Section / Text + accordion. Tytuł, lead, dopisek i odpowiedź 1 są z makiety; odpowiedzi 2–4 makieta
// chowa w zwiniętych pozycjach, więc są z copy-decku. Do zatwierdzenia przez szkołę: odpowiedź 2 (czy każda
// ścieżka dotyczy też kursów krótkich). Z odpowiedzi 3 wypadł „numer wpisu do RIS” (RIS a BUR: do potwierdzenia, patrz SchoolRegisters.jsx).
const FAQ = {
  title: 'Pytania o finansowanie kursu',
  description:
    'Wsparcie wymaga sprawdzenia aktualnych warunków. Sam zapis na kurs nie oznacza przyznania dofinansowania.',
  cta: { label: CTA_LABELS.askFunding, href: '#contact' },
  note: 'Informacje ogólne. O przyznaniu dofinansowania decyduje urząd pracy.',
  items: [
    {
      question: 'Czy szkoła gwarantuje dofinansowanie?',
      answer: 'Nie. O przyznaniu decyduje urząd pracy, pracodawca albo instytucja udzielająca pożyczki.',
    },
    {
      question: 'Czy dofinansowanie dotyczy także kursów krótkich?',
      answer:
        'Tak, o środki możesz się starać na kurs roczny i na kurs krótki. Złóż wniosek z wyprzedzeniem, bo decyzja musi zapaść przed startem kursu.',
    },
    {
      question: 'Jakie informacje o kursie są potrzebne do wniosku?',
      answer:
        'Zwykle nazwa i program kursu, liczba godzin, termin, cena i dane szkoły. Wszystko to jest w ofercie, którą przygotuje sekretariat. Listę wymagań sprawdź w swoim urzędzie.',
    },
    {
      question: 'Czy mam opłacić kurs przed decyzją o wsparciu?',
      answer:
        'Nie. Kosztów poniesionych przed przyznaniem środków urząd zwykle nie zwraca. Daj znać sekretariatowi, że czekasz na decyzję.',
    },
  ],
}

/**
 * Podstrona Dofinansowanie (Figma: Page / Dofinansowanie), sekcje w kolejności z makiety;
 * plan: docs/superpowers/plans/2026-12-10-podstrona-dofinansowanie.md. Tytuł karty z copy-decku.
 */
export default function Funding() {
  usePageTitle('Dofinansowanie kursu grafiki: urząd pracy, KFS')

  return (
    <>
      <FundingHero breadcrumb={BREADCRUMB} />
      <FundingPaths />
      <FundingSteps
        title="Jak uzyskać dofinansowanie w 4 krokach?"
        description="Kurs może sfinansować urząd pracy albo pracodawca z KFS."
      />
      <SchoolRegisters />
      <CtaFinal {...CTA} />
      <Faq {...FAQ} />
      <Contact showRating />
    </>
  )
}
