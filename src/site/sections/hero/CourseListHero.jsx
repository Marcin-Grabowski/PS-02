import AppLogoGrid from '@/site/sections/hero/AppLogoGrid.jsx'
import CenteredHero from '@/site/sections/hero/CenteredHero.jsx'

// Treść z Figmy (Section / Hero, Type=Centered logos). Lead w makiecie to niewypełniony tekst „lead”, więc
// zostaje dotychczasowy. W makiecie jest „Dyplom z hologramem”, a kursy krótkie kończą się certyfikatem
// (tak mówi lead i sekcja niżej), więc jest „Certyfikat”. Numer rejestru i hologram potwierdza szkoła, nie kod.
const HEADING = 'Kursy krótkie'
const LEAD = 'Jeden temat, kilka dni nauki z praktykami i certyfikat na koniec. Wybierz kurs i sprawdź najbliższy termin.'

/** Hero strony Kursy krótkie: treść i kafelki programów. Układ jest w CenteredHero. */
export default function CourseListHero({ breadcrumb }) {
  return (
    <CenteredHero
      id="course-list-hero-title"
      breadcrumb={breadcrumb}
      title={HEADING}
      lead={LEAD}
      proof={<AppLogoGrid compactMobile />}
      fitContent
      mobileStart
      certificateLabel="Certyfikat z hologramem"
    />
  )
}
