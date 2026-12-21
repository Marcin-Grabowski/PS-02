import { ContactLink } from '@/components/ui/contact-link.jsx'
import { FOR_COMPANIES_PATH } from '@/site/routes.js'
import EnrollmentMethods from '@/site/sections/offer/EnrollmentMethods.jsx'
import calculatorImage from '@/assets/funding/workspace-budget-calculator.jpg'
import officeImage from '@/assets/long-course/career-media.jpg'
import laptopImage from '@/assets/images/hero-media.jpg'
import meetingImage from '@/assets/admissions/people-reviewing-study-materials.jpg'
import designerImage from '@/assets/long-course/hero-media.jpg'
import projectImage from '@/assets/short-course/learn-media.jpg'

// Kolejność zakładek odpowiada makiecie Funding / Paths panel.
// Zdjęcie przy „Urząd pracy” jest z Figmy. Pozostałe zakładki mają w makiecie to samo zdjęcie sali, więc zamiast
// niego każda dostaje inne zdjęcie, które już jest na stronie; do podmiany, gdy będą docelowe.
const PATHS = [
  {
    value: 'urzad',
    tab: 'Urząd pracy',
    title: 'Szukam pracy i chcę zdobyć nowe umiejętności',
    description:
      'Zanim zapiszesz się na kurs, zapytaj w swoim urzędzie pracy o finansowanie szkolenia. Powiedz doradcy, jakiej pracy szukasz i który kurs pomoże Ci ją podjąć.',
    steps: [
      'Dowiedz się, kiedy można złożyć wniosek i jakie dokumenty do niego dołączyć.',
      <>
        Podaj nam nazwę kursu. W ofercie uwzględnimy program, liczbę godzin, termin i cenę.{' '}
        <ContactLink inverse href="#contact">Poproś o ofertę do wniosku</ContactLink>.
      </>,
    ],
    image: { src: calculatorImage, width: 1440, height: 960 },
  },
  {
    value: 'kfs',
    tab: 'KFS',
    title: 'Chcę skorzystać z KFS w pracy',
    description:
      'Jeśli chcesz wykorzystać kurs w obecnej pracy, porozmawiaj z pracodawcą o Krajowym Funduszu Szkoleniowym. To firma składa wniosek o środki na szkolenie pracownika.',
    steps: [
      'Wskaż konkretne zadanie, które chcesz wykonywać po kursie, np. samodzielne przygotowanie katalogu do druku.',
      <>
        Pracodawca może dołączyć ją do wniosku po sprawdzeniu warunków naboru w swoim urzędzie pracy.{' '}
        <ContactLink inverse href="#contact">Poproś o ofertę dla pracodawcy</ContactLink>.
      </>,
    ],
    image: { src: officeImage, width: 1440, height: 960 },
  },
  {
    value: 'pozyczka',
    tab: 'Pożyczka',
    title: 'Chcę rozłożyć koszt kursu na raty',
    description:
      'Pożyczka na kształcenie z programu BGK ma oprocentowanie 0%. Przed zapisem sprawdź, kto przyjmuje wnioski w Twoim regionie i kiedy przypada pierwsza rata.',
    steps: [
      'Porównaj cenę wybranego kursu z kwotą, którą możesz miesięcznie przeznaczyć na spłatę.',
      <>
        U wybranego partnera zapytaj też o możliwość umorzenia części pożyczki.{' '}
        <ContactLink inverse href="https://www.bgk.pl/produkty/pozyczka-na-ksztalcenie/">Sprawdź warunki i listę partnerów na stronie BGK</ContactLink>.
      </>,
    ],
    image: { src: laptopImage, width: 1920, height: 1278 },
  },
  {
    value: 'pracodawca',
    tab: 'Pracodawca',
    title: 'Chcę, żeby firma opłaciła mój kurs',
    description:
      'Jeśli firma ma budżet szkoleniowy, ustal z przełożonym, czy pokryje całą cenę kursu, czy jej część. Do rozmowy przyda Ci się program i przykład zadania, przy którym wykorzystasz nowe umiejętności.',
    steps: [
      'Uzgodnij termin zajęć i poproś dział księgowości o dane do faktury.',
      <>
        Jeśli podobnych umiejętności potrzebuje kilka osób, sprawdź ofertę dla zespołu.{' '}
        <ContactLink inverse href={FOR_COMPANIES_PATH}>Zobacz szkolenia dla firm</ContactLink>.
      </>,
    ],
    image: { src: meetingImage, width: 1439, height: 963 },
  },
  {
    value: 'koszty-firmy',
    tab: 'Koszty firmy',
    title: 'Prowadzę firmę i chcę rozliczyć kurs',
    description:
      'Wybierasz kurs do pracy nad zleceniami? Pokaż program osobie prowadzącej Twoją księgowość i ustal, czy przy Twojej formie opodatkowania możesz uwzględnić wydatek w kosztach.',
    steps: [
      'Wskaż związek kursu z usługą, którą świadczysz, np. przygotowaniem plików do druku dla klientów.',
      <>
        Podaj nazwę kursu i ustal z sekretariatem, kiedy przekazać dane do faktury.{' '}
        <ContactLink inverse href="#contact">Zapytaj o fakturę na firmę</ContactLink>.
      </>,
    ],
    image: { src: designerImage, width: 2500, height: 1875 },
  },
  {
    value: 'sponsor',
    tab: 'Sponsor',
    title: 'Mam sponsora, który opłaci kurs w zamian za projekt',
    description:
      'Możesz zaproponować firmie lub organizacji konkretny projekt, np. plakat wydarzenia. Ustalcie, jaką część ceny kursu sponsor pokryje w zamian za Twoją pracę.',
    steps: [
      'Przed zapisem uzgodnijcie, co dostarczysz, w jakim terminie i kiedy sponsor opłaci kurs.',
      <>
        Napisz, który kurs wybierasz i kto go opłaci. Sekretariat wystawi fakturę na sponsora.{' '}
        <ContactLink inverse href="#contact">Zapytaj o fakturę dla sponsora</ContactLink>.
      </>,
    ],
    image: { src: projectImage, width: 1600, height: 1066 },
  },
]

/**
 * Figma: Section / Funding paths. Układ jest w EnrollmentMethods, tu treść sześciu ścieżek i nowe Tabs
 * (wspólna powierzchnia magenta/100, aktywna zakładka magenta) na ciemnym gradiencie.
 */
export default function FundingPaths() {
  return (
    <EnrollmentMethods
      badge="Ścieżki finansowania"
      title="Skąd wziąć pieniądze na kurs?"
      description="Wybierz sposób finansowania, który rozważasz. Sprawdź, z kim porozmawiać przed zapisem i jakie informacje o kursie przygotować."
      tabsLabel="Ścieżka finansowania"
      tabsSurface="light"
      mobileSelect
      mobileStart
      paths={PATHS}
    />
  )
}
