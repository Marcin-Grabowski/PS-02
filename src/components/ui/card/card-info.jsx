import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'

/** Tło karty zależy od tła sekcji: on-gradient na ciemnej, white (z cieniem shadow/sm) na jasnej. */
const cardInfoVariants = cva('flex flex-col gap-5 rounded-2xl p-6', {
  variants: {
    background: {
      'on-gradient': 'bg-on-gradient text-white',
      white: 'bg-card text-foreground shadow-sm',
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
 * `category` to kolor ramki ikony albo numeru (kategoria kursu); bez niej kolor marki.
 * Szerokość wyznacza rodzic.
 */
export function CardInfo({ background, category = 'brand', icon, number, title, description, className, ...props }) {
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
          <Icon src={icon} />
        )}
      </Wrapper>
      <div className="flex flex-col gap-3">
        <h3 className="text-subtitle font-semibold">{title}</h3>
        <p className="text-body-md">{description}</p>
      </div>
    </div>
  )
}
