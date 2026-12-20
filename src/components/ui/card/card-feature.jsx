import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'

/**
 * Card / Feature z Figmy: ikona w Wrapperze (soft, brand, md), tytuł (subtitle/semibold) i opis
 * (body/md/regular), wszystko do lewej, w ramce 1 px bez tła i cienia (Figma 8476:17969). `icon` to adres pliku SVG. Tytuł to h3, więc karta wchodzi do sekcji z nagłówkiem h2.
 * Szerokość wyznacza rodzic.
 */
export function CardFeature({ icon, title, description, className, ...props }) {
  return (
    <div
      data-slot="card-feature"
      className={cn('flex flex-col items-start gap-5 rounded-xl border border-border p-6 text-foreground', className)}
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
