import { Button, buttonVariants } from '@/components/ui/button.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { PHONES } from '@/lib/contact.js'
import { cn } from '@/lib/utils'

// Domyślna treść to strona główna; podstrony (np. Rekrutacja) podają własną przez propsy.
const DEFAULT_TITLE = 'Kurs w Twoim terminie'
const DEFAULT_DESCRIPTION = 'Ustal harmonogram dla siebie albo zespołu, bez czekania na start grupy.'
// Akcje nie są jeszcze podpięte, a adres oferty dla firm nie jest znany, więc `href` to tymczasowo „#”.
const DEFAULT_PRIMARY = { label: 'Ustal termin kursu' }
const DEFAULT_SECONDARY = { label: 'Oferta dla firm', href: '#' }

/**
 * Przycisk z linkiem (gdy jest `href`) albo zwykły <button>, gdy akcja nie jest jeszcze podpięta.
 * `cn` jest konieczne: scala sprzeczne klasy z buttonVariants (np. border-transparent i kolor ramki),
 * tak jak robi to komponent Button.
 */
function CtaAction({ label, href, variant }) {
  if (!href) return <Button variant={variant}>{label}</Button>
  return (
    <a href={href} className={cn(buttonVariants({ variant }))}>
      {label}
    </a>
  )
}

/**
 * Figma: Section / CTA final, type=Dark (grupa „07 Conversion” w indeksie sekcji): duże pudełko
 * na ciemnym gradiencie z nagłówkiem, telefonem i dwoma przyciskami. Wariantu Business banner
 * na razie nie ma. Na mobile tekst jest wyrównany do lewej, a przyciski leżą jeden pod drugim.
 * - `title`, `description`: nagłówek i pierwszy wiersz pod nim (drugi to zawsze telefony szkoły);
 * - `primary`, `secondary`: { label, href }; `href` jest opcjonalny (bez niego przycisk nic nie robi);
 * - `className`: zmiana paddingu sekcji, np. `lg:pb-24` na podstronie, gdzie CTA jest ostatnie przed stopką.
 */
export default function CtaFinal({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  primary = DEFAULT_PRIMARY,
  secondary = DEFAULT_SECONDARY,
  className,
}) {
  return (
    <section
      aria-labelledby="cta-final-title"
      className={cn('section-gutter flex flex-col items-center bg-page py-12', className)}
    >
      <div className="section-container bg-brand-gradient relative overflow-hidden rounded-3xl px-6 py-10 md:px-20 md:py-12 md:shadow-sm">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-65.2px] -left-11.75 size-55.5 rounded-full bg-decoration-primary opacity-20 blur-2xl"
        />
        <div className="relative flex flex-col gap-6 text-white md:items-center md:text-center">
          <div className="flex flex-col gap-4 md:max-w-210.5">
            <h2 id="cta-final-title" className="text-h2">
              {title}
            </h2>
            <div className="flex flex-col gap-2 text-body-md md:items-center">
              <p className="md:max-w-156">{description}</p>
              <p>
                Zadzwoń:{' '}
                <ContactLink inverse href={PHONES[0].href}>
                  {PHONES[0].label}
                </ContactLink>{' '}
                lub{' '}
                <ContactLink inverse href={PHONES[1].href}>
                  {PHONES[1].label}
                </ContactLink>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:justify-center md:gap-4">
            <CtaAction {...primary} variant="inverse" />
            <CtaAction {...secondary} variant="outline-inverse" />
          </div>
        </div>
      </div>
    </section>
  )
}
