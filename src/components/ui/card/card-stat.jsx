import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'

/** Tło karty zależy od tła sekcji: grey na białej, white na szarej, on-gradient na ciemnej. */
const cardStatVariants = cva('flex items-center gap-3 rounded-2xl p-3', {
  variants: {
    background: {
      grey: 'bg-muted text-foreground',
      white: 'bg-background text-foreground',
      'on-gradient': 'bg-on-gradient text-white',
    },
  },
  defaultVariants: {
    background: 'grey',
  },
})

/**
 * Karta z jednym faktem o szkole (np. „28 lat” + „Uczymy grafiki od 1998 roku”). W Figmie ten
 * komponent nazywa się Card / Highlight: ikona w Wrapperze (soft, brand, md) i dwa wiersze tekstu
 * (body/md/semibold + caption/regular). `icon` to adres pliku SVG; bez niego karta nie ma ikony.
 * Szerokość wyznacza rodzic (w Figmie karta ma domyślnie 240 px).
 */
export function CardStat({ background, icon, title, description, className, ...props }) {
  return (
    <div data-slot="card-stat" className={cn(cardStatVariants({ background }), className)} {...props}>
      {icon && (
        <Wrapper type="soft" color="brand" size="md">
          <Icon src={icon} />
        </Wrapper>
      )}
      <div className="flex min-w-px flex-1 flex-col gap-0.5 wrap-break-word">
        <p className="text-body-md font-semibold">{title}</p>
        <p className="text-xs font-normal">{description}</p>
      </div>
    </div>
  )
}

export { cardStatVariants }
