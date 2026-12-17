import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import dotMask from '@/assets/icons/badge-dot.svg'

/** Kropka 10×10 w ramce 12×12, kolorowana kolorem tekstu badge'a (zwykła Icon z mniejszą maską). */
export function BadgeDot() {
  return <Icon src={dotMask} size={12} className="mask-size-[10px_10px]" />
}

/**
 * Badge z Figmy: variant default (pełne tło), secondary (jasne tło), outline (ramka 1 px), ghost
 * (sam tekst, np. nadtytuł sekcji) lub destructive (błąd, tylko neutral), size default
 * (24 px, py-1) lub sm (20 px, py-0.5), tekst text-xs/regular; ghost ma własne grubości (compoundVariants). Kolor: 4 kategorie kursów, important,
 * info, neutral i white (tylko na ciemne tło; nie dla destructive).
 * Ramka outline to `outline` z ujemnym offsetem (nie `border`), żeby wysokość zostawała 24 / 20 px jak w Figmie.
 */
const badgeVariants = cva(
  'inline-flex items-center justify-center gap-1 rounded-full text-xs font-normal whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'px-2',
        secondary: 'px-2',
        outline: 'px-2 outline-1 -outline-offset-1',
        ghost: '',
        destructive: 'px-2',
      },
      size: {
        default: 'py-1',
        sm: 'py-0.5',
      },
      // Kolor tekstu (…/fg); w default i destructive nadpisują go compoundVariants poniżej.
      color: {
        important: 'text-badge-important-foreground',
        info: 'text-badge-info-foreground',
        neutral: 'text-badge-neutral-foreground',
        white: 'text-badge-white-foreground',
        'grafika-3d': 'text-cat-3d-foreground',
        'dtp-i-druk': 'text-cat-dtp-foreground',
        'web-i-ux': 'text-cat-web-foreground',
        'grafika-i-marketing': 'text-cat-marketing-foreground',
      },
    },
    compoundVariants: [
      // default: akcent + tekst na akcencie
      { variant: 'default', color: 'grafika-3d', className: 'bg-cat-3d-accent text-cat-3d-accent-foreground' },
      { variant: 'default', color: 'dtp-i-druk', className: 'bg-cat-dtp-accent text-cat-dtp-accent-foreground' },
      { variant: 'default', color: 'web-i-ux', className: 'bg-cat-web-accent text-cat-web-accent-foreground' },
      {
        variant: 'default',
        color: 'grafika-i-marketing',
        className: 'bg-cat-marketing-accent text-cat-marketing-accent-foreground',
      },
      {
        variant: 'default',
        color: 'important',
        className: 'bg-badge-important-accent text-badge-important-accent-foreground',
      },
      { variant: 'default', color: 'info', className: 'bg-badge-info-accent text-badge-info-accent-foreground' },
      {
        variant: 'default',
        color: 'neutral',
        className: 'bg-badge-neutral-accent text-badge-neutral-accent-foreground',
      },
      { variant: 'default', color: 'white', className: 'bg-badge-white-accent text-badge-white-accent-foreground' },
      // secondary: jasne tło (tekst z koloru)
      { variant: 'secondary', color: 'grafika-3d', className: 'bg-cat-3d' },
      { variant: 'secondary', color: 'dtp-i-druk', className: 'bg-cat-dtp' },
      { variant: 'secondary', color: 'web-i-ux', className: 'bg-cat-web' },
      { variant: 'secondary', color: 'grafika-i-marketing', className: 'bg-cat-marketing' },
      { variant: 'secondary', color: 'important', className: 'bg-badge-important' },
      { variant: 'secondary', color: 'info', className: 'bg-badge-info' },
      { variant: 'secondary', color: 'neutral', className: 'bg-badge-neutral' },
      { variant: 'secondary', color: 'white', className: 'bg-badge-white text-badge-white-accent-foreground' },
      // outline: ramka w kolorze tekstu (neutral: osobny token border)
      { variant: 'outline', color: 'grafika-3d', className: 'outline-cat-3d-foreground' },
      { variant: 'outline', color: 'dtp-i-druk', className: 'outline-cat-dtp-foreground' },
      { variant: 'outline', color: 'web-i-ux', className: 'outline-cat-web-foreground' },
      { variant: 'outline', color: 'grafika-i-marketing', className: 'outline-cat-marketing-foreground' },
      { variant: 'outline', color: 'important', className: 'outline-badge-important-foreground' },
      { variant: 'outline', color: 'info', className: 'outline-badge-info-foreground' },
      { variant: 'outline', color: 'neutral', className: 'outline-badge-neutral-border' },
      { variant: 'outline', color: 'white', className: 'outline-badge-white-foreground' },
      // ghost: 24 px to pogrubione wersaliki, 20 px zwykły zapis w medium (w Figmie biały 20 px jest jak 24 px)
      { variant: 'ghost', size: 'default', className: 'font-bold tracking-[0.5px] uppercase' },
      { variant: 'ghost', size: 'sm', className: 'font-medium' },
      { variant: 'ghost', size: 'sm', color: 'white', className: 'font-bold tracking-[0.5px] uppercase' },
      // destructive: niezależny od koloru
      { variant: 'destructive', className: 'bg-badge-destructive text-badge-destructive-foreground' },
    ],
    defaultVariants: {
      variant: 'secondary',
      size: 'default',
      color: 'important',
    },
  },
)

export function Badge({ variant, size, color, icon, className, children }) {
  return (
    <span className={cn(badgeVariants({ variant, size, color }), className)}>
      {icon}
      {children}
    </span>
  )
}

export { badgeVariants }
