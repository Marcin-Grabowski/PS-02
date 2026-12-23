import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'
import { CTA_LABELS } from '@/site/cta-labels.js'
import { ENROLLMENT_SEASON } from '@/site/enrollment.js'
import CenteredHero from '@/site/sections/hero/CenteredHero.jsx'
import { ENROLLMENT_DEADLINE } from '@/site/enrollment.js'

// The heading and lead are working copy from the mockup (edit them here). The enrollment deadline is in enrollment.js.
const HEADING = `Nabór na kursy roczne trwa do ${ENROLLMENT_DEADLINE}`
const LEAD = 'Na kursy krótkie zapisujesz się na wybrany termin. Szczegóły zapisów znajdziesz poniżej.'

/**
 * Hero of the Rekrutacja page: the content and what differs from the others. The layout is in CenteredHero. Two
 * buttons (Figma has show-buttons off, here on): "Wybierz kierunek" scrolls to the annual course programs,
 * "Zapytaj o kurs" to the form; on mobile they stack, full width. The badge above the heading is shorter than the
 * default, because that one would say the same as the heading ("Nabór na kursy roczne … do …").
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
      // Figma: here there are 96 px above the registers (64 px on the course list).
      proofClassName="lg:pt-24"
      // Rating and review count in body/sm (14 px) in this hero only; stars (role="img") unchanged.
      ratingClassName="whitespace-nowrap [&_span:not([role=img])]:text-body-sm"
    />
  )
}
