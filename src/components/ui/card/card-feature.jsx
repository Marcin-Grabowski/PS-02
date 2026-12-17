import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'

/**
 * Card / Feature z Figmy: wyśrodkowana ikona w Wrapperze (soft, brand, md), tytuł (subtitle/semibold)
 * i opis (body/md/regular), bez tła i cienia. To inny komponent niż CardInfo (ten ma tło i tekst do
 * lewej). `icon` to adres pliku SVG. Tytuł to h3, więc karta wchodzi do sekcji z nagłówkiem h2.
 * Szerokość wyznacza rodzic.
 */
export function CardFeature({ icon, title, description, className, ...props }) {
  return (
    <div
      data-slot="card-feature"
      className={cn('flex flex-col items-center gap-5 rounded-2xl p-6 text-center text-foreground', className)}
      {...props}
    >
      <Wrapper type="soft" color="brand" size="md">
        <Icon src={icon} />
      </Wrapper>
      <div className="flex flex-col gap-3">
        <h3 className="text-subtitle font-semibold">{title}</h3>
        <p className="text-body-md">{description}</p>
      </div>
    </div>
  )
}
