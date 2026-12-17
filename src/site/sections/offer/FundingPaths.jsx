import { ContactLink } from '@/components/ui/contact-link.jsx'
import EnrollmentMethods from '@/site/sections/offer/EnrollmentMethods.jsx'
import calculatorImage from '@/assets/funding/workspace-budget-calculator.jpg'
import officeImage from '@/assets/long-course/career-media.jpg'
import laptopImage from '@/assets/images/hero-media.jpg'
import meetingImage from '@/assets/admissions/people-reviewing-study-materials.jpg'
import designerImage from '@/assets/long-course/hero-media.jpg'
import projectImage from '@/assets/short-course/learn-media.jpg'

// Teksty z Figmy (Funding / Paths panel) i copy-decku („Ścieżki finansowania”), kolejność zakładek z Figmy.
// Zdjęcie przy „Urząd pracy” jest z Figmy. Pozostałe zakładki mają w makiecie to samo zdjęcie sali, więc zamiast
// niego każda dostaje inne zdjęcie, które już jest na stronie; do podmiany, gdy będą docelowe.
const PATHS = [
  {
    value: 'urzad',
    tab: 'Urząd pracy',
    title: 'Szukam pracy albo jestem bez pracy',
    description:
      'Zarejestruj się w urzędzie pracy i zapytaj doradcę o dofinansowanie kursu albo bon szkoleniowy. W Krakowie to Grodzki Urząd Pracy. Do wniosku przygotujemy ofertę z programem, terminem i ceną kursu.',
    image: { src: calculatorImage, width: 1440, height: 960 },
  },
  {
    value: 'kfs',
    tab: 'KFS',
    title: 'Pracuję na etacie',
    description:
      'Pracodawca składa wniosek o środki z Krajowego Funduszu Szkoleniowego w urzędzie pracy właściwym dla siedziby firmy. Ty wybierasz kurs, a my przygotowujemy ofertę do wniosku.',
    image: { src: officeImage, width: 1440, height: 960 },
  },
  {
    value: 'pozyczka',
    tab: 'Pożyczka',
    title: 'Chcę zapłacić sam(-a), ale nie od razu',
    description: (
      <>
        Możesz wziąć nieoprocentowaną pożyczkę na kształcenie. Może z niej skorzystać każda osoba, która podnosi
        kwalifikacje, a część kwoty może zostać umorzona. Pożyczki udziela konsorcjum Agencji Rozwoju Regionalnego w
        Starachowicach i Fundacji Fundusz Współpracy na podstawie umowy z Bankiem Gospodarstwa Krajowego. Szczegóły:{' '}
        <ContactLink inverse href="https://pozyczkinaksztalcenie.pl">
          pozyczkinaksztalcenie.pl
        </ContactLink>
        .
      </>
    ),
    image: { src: laptopImage, width: 1920, height: 1278 },
  },
  {
    value: 'pracodawca',
    tab: 'Pracodawca',
    title: 'Mój pracodawca chce za mnie zapłacić',
    description:
      'Pracodawca może pokryć koszt kursu w całości albo w części. Jeśli tworzy dla Ciebie nowe stanowisko albo przechodzi restrukturyzację, może dostać na to pieniądze z urzędu pracy. Szkolisz cały zespół? Zobacz ofertę dla firm.',
    image: { src: meetingImage, width: 1439, height: 963 },
  },
  {
    value: 'koszty-firmy',
    tab: 'Koszty firmy',
    title: 'Prowadzę działalność gospodarczą',
    description:
      'Opłatę za kurs możesz wliczyć w koszty firmy. Obniżasz w ten sposób zysk, a więc i podatek. Poproś o fakturę na firmę, a szczegóły potwierdź z księgowym.',
    image: { src: designerImage, width: 2500, height: 1875 },
  },
  {
    value: 'sponsor',
    tab: 'Sponsor',
    title: 'Ktoś zapłaci za kurs w zamian za moją pracę',
    description:
      'Sponsor, np. firma albo organizacja, opłaca Twój kurs, a Ty w zamian wykonujesz dla niego projekty graficzne. Fakturę za kurs wystawiamy na sponsora.',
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
      description="Wybierz sytuację, która Cię opisuje. Przy każdej ścieżce piszemy, od czego zacząć i co przygotuje szkoła."
      tabsLabel="Ścieżka finansowania"
      tabsSurface="light"
      mobileSelect
      mobileStart
      paths={PATHS}
    />
  )
}
