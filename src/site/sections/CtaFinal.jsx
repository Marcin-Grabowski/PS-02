import { Button, buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'

/**
 * Figma: Section / CTA final, type=Dark (grupa „07 Conversion” w indeksie sekcji): duże pudełko
 * na ciemnym gradiencie z nagłówkiem, telefonem i dwoma przyciskami. Wariantu Business banner
 * na razie nie ma. Na mobile tekst jest wyrównany do lewej, a przyciski leżą jeden pod drugim.
 */
export default function CtaFinal() {
  return (
    <section
      aria-labelledby="cta-final-title"
      className="section-gutter flex flex-col items-center bg-page py-12"
    >
      <div className="section-container bg-brand-gradient relative overflow-hidden rounded-3xl px-6 py-10 md:px-20 md:py-12 md:shadow-sm">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-65.2px] -left-11.75 size-55.5 rounded-full bg-decoration-primary opacity-20 blur-2xl"
        />
        <div className="relative flex flex-col gap-6 text-white md:items-center md:text-center">
          <div className="flex flex-col gap-4 md:max-w-210.5">
            <h2 id="cta-final-title" className="text-h2">
              Kurs w Twoim terminie
            </h2>
            <div className="flex flex-col gap-2 text-body-md md:items-center">
              <p className="md:max-w-156">
                Ustal harmonogram dla siebie albo zespołu, bez czekania na start grupy.
              </p>
              <p>Zadzwoń: +48 504 068 626 lub +48 12 411 65 66</p>
            </div>
          </div>

          {/* Akcje nie są jeszcze podpięte, a adres oferty dla firm nie jest znany, więc `href` to tymczasowo „#”. */}
          <div className="flex flex-col gap-3 md:flex-row md:justify-center md:gap-4">
            <Button variant="inverse">Ustal termin kursu</Button>
            <a href="#" className={cn(buttonVariants({ variant: 'outline-inverse' }))}>
              Oferta dla firm
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
