import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'

/**
 * Tło karty zależy od tła sekcji (nazwy z Figmy): grey na białej, white na szarej, on-gradient na
 * ciemnej; outline to karta z ramką bez tła (Media split). Mimo nazw grey to biała karta z cieniem shadow/sm (color/bg/card), a white to
 * color/bg/background (#fafafa, token page), bez cienia.
 */
const cardStatVariants = cva('flex items-center gap-3 rounded-2xl p-3', {
  variants: {
    background: {
      grey: 'bg-card text-foreground shadow-sm',
      white: 'bg-page text-foreground',
      'on-gradient': 'bg-on-gradient text-white',
      // Figma (Media split, content=cards): karta bez tła i cienia, z ramką 1 px, Wrapper sm i tekst body/sm.
      outline: 'rounded-xl border border-border p-4 text-foreground',
      // Figma (Media split: Czego się nauczysz, Ścieżki zawodowe): bez ramki i paddingu (sam Wrapper sm i tekst).
      // Mobile: karta 72 px (radius xl, padding 16, białe tło bez cienia), jak w Figmie 8532:4417.
      plain: 'p-0 text-foreground max-sm:rounded-xl max-sm:bg-card max-sm:p-4',
    },
  },
  defaultVariants: {
    background: 'grey',
  },
})

/**
 * Karta z jednym faktem o szkole (np. „28 lat” + „Uczymy grafiki od 1998 roku”). W Figmie ten
 * komponent nazywa się Card / Highlight: ikona w Wrapperze (soft, brand, md) i dwa wiersze tekstu
 * (body/md/semibold + caption/regular). `icon` to adres pliku SVG (`iconSize` w px, domyślnie 24, np.
 * 32 dla ikon narysowanych na 32 px, jak globe); bez niego karta nie ma ikony. `category` to kolor
 * Wrappera: brand (domyślnie) albo kategoria kursu (grafika-3d, dtp-i-druk, web-i-ux,
 * grafika-i-marketing). `compactOnMobile` daje na mobile wariant „Card / Highlight - mobile” z Figmy (Wrapper 40 px,
 * karta 64 px). Szerokość wyznacza rodzic (w Figmie karta ma domyślnie 240 px).
 */
export function CardStat({
  background,
  category = 'brand',
  icon,
  iconSize = 24,
  compactOnMobile = false,
  title,
  description,
  className,
  ...props
}) {
  const outline = background === 'outline' || background === 'plain'
  return (
    <div data-slot="card-stat" className={cn(cardStatVariants({ background }), compactOnMobile && 'max-sm:h-16', className)} {...props}>
      {icon && (
        <Wrapper
          type="soft"
          color={category}
          size={outline ? 'sm' : 'md'}
          className={compactOnMobile ? 'max-sm:size-10 max-sm:rounded-lg' : undefined}
        >
          <Icon src={icon} size={outline ? 24 : iconSize} />
        </Wrapper>
      )}
      <div className="flex min-w-px flex-1 flex-col gap-0.5 wrap-break-word">
        <p className={cn('font-semibold', outline ? 'text-body-sm' : 'text-body-md')}>{title}</p>
        <p className={cn('font-normal', outline ? 'text-body-sm' : 'text-xs')}>{description}</p>
      </div>
    </div>
  )
}

export { cardStatVariants }
