import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'

/** Tło karty zależy od tła sekcji: on-gradient na ciemnej, white (ramka 1 px bez cienia; mobile z cieniem shadow/sm) na jasnej. */
const cardInfoVariants = cva('flex flex-col gap-5 rounded-2xl p-6', {
  variants: {
    background: {
      'on-gradient': 'bg-on-gradient text-white',
      // Figma: na jasnej sekcji karta jest bez tła i cienia, z ramką 1 px (Section / Audience 8468:15861);
      // na mobile zostaje biała karta z cieniem.
      // Figma (Section / Enrollment, Funding i Cooperation steps): karta kroku bez tła, ramki i cienia, wyśrodkowana,
      // tytuł 18/28; na mobile zostaje biała karta z cieniem, tekst do lewej.
      plain:
        'items-center rounded-xl text-center text-foreground max-sm:items-start max-sm:rounded-2xl max-sm:bg-card max-sm:text-left max-sm:shadow-sm [&_h3]:text-lg',
      white: 'rounded-xl border border-border text-foreground max-sm:rounded-2xl max-sm:border-0 max-sm:bg-card max-sm:shadow-sm',
      // Figma (Section / Audience): karta bez tła i cienia, z ramką 1 px i zaokrągleniem 12 px.
      outline: 'rounded-xl border border-border text-foreground',
    },
  },
  defaultVariants: {
    background: 'on-gradient',
  },
})

/**
 * Card z Figmy (Background=On gradient albo White; inne tła dojdą z sekcjami, które ich używają):
 * ikona w Wrapperze (soft, brand, md), tytuł (subtitle/semibold) i opis (body/md/regular).
 * `icon` to adres pliku SVG. Zamiast ikony może być `number` (karta kroku zapisu: liczba h4/medium
 * w tym samym Wrapperze); jest ozdobą (aria-hidden), bo kolejność kroków niesie lista uporządkowana.
 * `description` może zawierać linki. Tytuł to h3, więc karta wchodzi do sekcji z nagłówkiem h2.
 * `iconSize` to rozmiar ikony w px (domyślnie 24; 32 w kartach tematów szkoleń).
 * `category` to kolor ramki ikony albo numeru (kategoria kursu); bez niej kolor marki.
 * Szerokość wyznacza rodzic.
 */
export function CardInfo({ background, category = 'brand', icon, iconSize = 24, number, title, description, className, ...props }) {
  return (
    <div
      data-slot="card-info"
      className={cn(cardInfoVariants({ background }), className)}
      {...props}
    >
      <Wrapper type="soft" color={category} size="md">
        {number ? (
          <span aria-hidden="true" className="text-h4 font-medium">
            {number}
          </span>
        ) : (
          <Icon src={icon} size={iconSize} />
        )}
      </Wrapper>
      <div className="flex flex-col gap-3">
        <h3 className="text-subtitle font-semibold">{title}</h3>
        <p className="text-body-md">{description}</p>
      </div>
    </div>
  )
}
