import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'
import { CTA_LABELS } from '@/site/cta-labels.js'
import { ENROLLMENT_SEASON } from '@/site/enrollment.js'
import CenteredHero from '@/site/sections/hero/CenteredHero.jsx'
import { ENROLLMENT_DEADLINE } from '@/site/enrollment.js'

// Nagłówek i lead to teksty robocze z makiety (zmienia się je tutaj). Termin naboru jest w enrollment.js.
const HEADING = `Nabór na kursy roczne trwa do ${ENROLLMENT_DEADLINE}`
const LEAD = 'Na kursy krótkie zapisujesz się na wybrany termin. Szczegóły zapisów znajdziesz poniżej.'

/**
 * Hero strony Rekrutacja: treść i to, czym różni się od pozostałych. Układ jest w CenteredHero. Dwa przyciski
 * (Figma ma show-buttons wyłączone, tu włączone): „Wybierz kierunek” przewija do programów kursów rocznych,
 * „Zapytaj o kurs” do formularza; na mobile są jeden pod drugim, na całą szerokość. Plakietka nad nagłówkiem
 * jest krótsza niż domyślna, bo ta mówiłaby to samo co nagłówek („Nabór na kursy roczne … do …”).
 */
export default function AdmissionsHero({ breadcrumb }) {
  return (
    <CenteredHero
      id="admissions-hero-title"
      breadcrumb={breadcrumb}
      badge={`Kursy roczne ${ENROLLMENT_SEASON}`}
      title={HEADING}
      lead={LEAD}
      certificateLabel="Dyplom lub certyfikat Publishing School"
      actions={
        <>
          <a href="#long-courses" className={cn(buttonVariants())}>
            {CTA_LABELS.chooseCourse}
          </a>
          <a href="#contact" className={cn(buttonVariants({ variant: 'outline' }))}>
            {CTA_LABELS.askCourse}
          </a>
        </>
      }
      // Figma: tu nad rejestrami jest 96 px (na liście kursów 64 px).
      proofClassName="lg:pt-24"
      // Ocena i liczba opinii w body/sm (14 px) tylko w tym hero; gwiazdki (role="img") bez zmian.
      ratingClassName="whitespace-nowrap [&_span:not([role=img])]:text-body-sm"
    />
  )
}
