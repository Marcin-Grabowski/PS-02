import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'

/**
 * Card z Figmy (Background=On gradient; inne tła dojdą z sekcjami, które ich używają): ikona
 * w Wrapperze (soft, brand, md), tytuł (subtitle/semibold) i opis (body/md/regular) na tle
 * color/bg/on-gradient. `icon` to adres pliku SVG. Tytuł to h3, więc karta wchodzi do sekcji
 * z nagłówkiem h2. Szerokość wyznacza rodzic.
 */
export function CardInfo({ icon, title, description, className, ...props }) {
  return (
    <div
      data-slot="card-info"
      className={cn('flex flex-col gap-5 rounded-2xl bg-on-gradient p-6 text-white', className)}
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
