import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'
import CenteredHero from '@/site/sections/hero/CenteredHero.jsx'
// Nagłówek i lead są wspólne z poprzednim hero (w makiecie to teksty robocze), więc zmienia się je
// w jednym miejscu: RekrutacjaHero.jsx.
import { HEADING, LEAD } from '@/site/sections/hero/RekrutacjaHero.jsx'

// Figma: show-buttons jest wyłączone. `true` przywraca przycisk (tekst i cel do ustalenia).
const SHOW_BUTTONS = false

/** Hero strony Rekrutacja: treść i to, czym różni się od pozostałych. Układ jest w CenteredHero. */
export default function RekrutacjaHeroShadcn({ breadcrumb }) {
  return (
    <CenteredHero
      id="rekrutacja-hero-title"
      breadcrumb={breadcrumb}
      title={HEADING}
      lead={LEAD}
      actions={
        SHOW_BUTTONS && (
          <a href="#kursy-roczne" className={cn(buttonVariants())}>
            Button do ustalenia
          </a>
        )
      }
      // Figma: tu nad rejestrami jest 96 px (na liście kursów 64 px).
      proofClassName="lg:pt-24"
      // Ocena i liczba opinii w body/sm (14 px) tylko w tym hero; gwiazdki (role="img") bez zmian.
      ratingClassName="whitespace-nowrap [&_span:not([role=img])]:text-body-sm"
    />
  )
}
