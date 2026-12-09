import { useId } from 'react'
import { CtaAction, CtaGlow } from '@/site/sections/contact/CtaParts.jsx'
import { cn } from '@/lib/utils'

// Domyślna treść to oferta dla firm (Figma: Section / CTA final, type=Business banner); podstrony mogą podać własną.
const DEFAULT_TITLE = 'Szkolisz zespół?'
const DEFAULT_DESCRIPTION = 'Zobacz ofertę szkoleń dla firm'
// Strona oferty dla firm jeszcze nie istnieje, więc przycisk nie ma `href` i jest wyłączony (linkProps),
// tak jak „Oferta dla firm” w CtaFinal. Gdy strona powstanie, wystarczy podać `href`.
const DEFAULT_ACTION = { label: 'Oferta dla firm' }

/**
 * Figma: Section / CTA final, type=Business banner (grupa „07 Conversion” w indeksie sekcji): pasek na całą
 * szerokość strony, na ciemnym gradiencie, z krótkim nagłówkiem po lewej i jednym przyciskiem po prawej.
 * Mniejszy odpowiednik CtaFinal (to samo tło i przycisk), na końcu strony tuż nad stopką. Na mobile
 * tekst i przycisk leżą jeden pod drugim, a przycisk ma pełną szerokość.
 * - `title`, `description`: dwa wiersze jednego nagłówka h2 (pytanie i zachęta);
 * - `action`: { label, href }; `href` jest opcjonalny (bez niego przycisk jest wyłączony);
 * - `className`: zmiana paddingu sekcji (Figma: 64 px góra i dół, padding/section/y-compact).
 */
export default function CtaBanner({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  action = DEFAULT_ACTION,
  className,
}) {
  // useId, a nie stałe id: na jednej stronie jest też CtaFinal z własnym nagłówkiem.
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'section-gutter relative flex flex-col items-center overflow-hidden bg-brand-gradient py-12 lg:py-16',
        className,
      )}
    >
      <CtaGlow />
      <div className="section-container relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-8">
        <h2 id={titleId} className="text-h4 text-white">
          <span className="block">{title}</span>
          <span className="block">{description}</span>
        </h2>
        <CtaAction {...action} variant="inverse" />
      </div>
    </section>
  )
}
