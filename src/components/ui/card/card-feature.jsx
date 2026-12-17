import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'

/**
 * Card / Feature z Figmy: wyśrodkowana ikona w Wrapperze (soft, brand, md), tytuł (subtitle/semibold)
 * i opis (body/md/regular), bez tła i cienia. To inny komponent niż CardInfo (ten ma tło i tekst do
 * lewej). `icon` to adres pliku SVG. Tytuł to h3, więc karta wchodzi do sekcji z nagłówkiem h2.
 * Szerokość wyznacza rodzic.
 *
 * `large` (Figma: Section / Audience, 8468:15861): od `sm` ikona 56 px bez ramki i tytuł h4 (24/32); na
 * mobile biała karta z tekstem do lewej i ikoną w ramce (Figma 8511:2). `category` to kolor ikony
 * (kategoria kursu), bez niej kolor marki.
 */
export function CardFeature({ icon, title, description, large = false, category = 'brand', className, ...props }) {
  return (
    <div
      data-slot="card-feature"
      className={cn(
        'flex flex-col items-center gap-5 rounded-2xl p-6 text-center text-foreground',
        large && 'max-sm:items-start max-sm:bg-card max-sm:text-left max-sm:shadow-sm',
        className,
      )}
      {...props}
    >
      <Wrapper type="soft" color={category} size="md" className={large ? 'sm:size-14 sm:bg-transparent' : undefined}>
        {/* size={null}: rozmiar z klas, bo styl inline nie zna breakpointów. */}
        <Icon src={icon} size={large ? null : 24} className={large ? 'size-6 sm:size-14' : undefined} />
      </Wrapper>
      <div className="flex flex-col gap-3">
        <h3 className={cn('text-subtitle font-semibold', large && 'sm:text-h4')}>{title}</h3>
        <p className="text-body-md">{description}</p>
      </div>
    </div>
  )
}
