import DofinansowanieHero from '@/site/sections/hero/DofinansowanieHero.jsx'
import SciezkiFinansowania from '@/site/sections/offer/SciezkiFinansowania.jsx'
import KrokiDofinansowanie from '@/site/sections/offer/KrokiDofinansowanie.jsx'
import SchoolRegisters from '@/site/sections/content/SchoolRegisters.jsx'
import CtaFinal from '@/site/sections/contact/CtaFinal.jsx'
import Faq from '@/site/sections/content/Faq.jsx'
import Contact from '@/site/sections/contact/Contact.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { DOFINANSOWANIE_PATH, HOME_PATH } from '@/site/routes.js'

const BREADCRUMB = [
  { label: 'Strona główna', href: HOME_PATH },
  { label: 'Dofinansowanie', href: DOFINANSOWANIE_PATH },
]

// Figma: Section / CTA final. „Zobacz kursy” prowadzi tam, gdzie „Kursy” w nagłówku strony.
const CTA = {
  title: 'Nie wiesz, które dofinansowanie wybrać?',
  description: 'Zadzwoń albo napisz. Telefon odbieramy codziennie od 9:00 do 20:00.',
  primary: { label: 'Zadaj pytanie', href: '#kontakt' },
  secondary: { label: 'Zobacz kursy', href: '/#kursy-roczne' },
}

// Figma: Section / Text + accordion. Tytuł, lead, dopisek i odpowiedź 1 są z makiety; odpowiedzi 2–4 makieta
// chowa w zwiniętych pozycjach, więc są z copy-decku. Do zatwierdzenia przez szkołę: odpowiedź 2 (czy każda
// ścieżka dotyczy też kursów krótkich). Z odpowiedzi 3 wypadł „numer wpisu do RIS” (RIS a BUR: do potwierdzenia, patrz SchoolRegisters.jsx).
const FAQ = {
  title: 'Pytania o finansowanie kursu',
  description:
    'Wsparcie wymaga sprawdzenia aktualnych warunków. Sam zapis na kurs nie oznacza przyznania dofinansowania.',
  cta: { label: 'Zadaj pytanie', href: '#kontakt' },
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
export default function Dofinansowanie() {
  usePageTitle('Dofinansowanie kursu grafiki: urząd pracy, KFS | Publishing School')

  return (
    <>
      <DofinansowanieHero breadcrumb={BREADCRUMB} />
      <SciezkiFinansowania />
      <KrokiDofinansowanie
        title="Jak uzyskać dofinansowanie w 4 krokach?"
        description="Kurs może sfinansować urząd pracy albo pracodawca z KFS."
      />
      <SchoolRegisters />
      <CtaFinal {...CTA} />
      <Faq {...FAQ} />
      <Contact showCall />
    </>
  )
}
