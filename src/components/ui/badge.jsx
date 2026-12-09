import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import dotMask from '@/assets/icons/badge-dot.svg'

/** Kropka 10×10 w ramce 12×12, kolorowana kolorem tekstu badge'a (zwykła Icon z mniejszą maską). */
export function BadgeDot() {
  return <Icon src={dotMask} size={12} className="mask-size-[10px_10px]" />
}

/**
 * Badge z Figmy: variant default (pełne tło, na razie z kolorami kategorii i important), secondary
 * (jasne tło) lub ghost (sam tekst, np. nadtytuł sekcji), size default (24 px, py-1) lub
 * sm (20 px, py-0.5), tekst text-xs/medium. Kolor white (biały tekst) jest tylko na ciemne tło
 * i na razie tylko dla ghost.
 */
const badgeVariants = cva(
  'inline-flex items-center justify-center gap-1 rounded-full text-xs font-medium whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'px-2',
        secondary: 'px-2',
        ghost: '',
      },
      size: {
        default: 'py-1',
        sm: 'py-0.5',
      },
      color: {
        important: 'text-badge-important-foreground',
        info: 'text-badge-info-foreground',
        white: 'text-badge-white-foreground',
        'grafika-3d': '',
        'dtp-i-druk': '',
        'web-i-ux': '',
        'grafika-i-marketing': '',
      },
    },
    compoundVariants: [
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
      { variant: 'secondary', color: 'important', className: 'bg-badge-important' },
      { variant: 'secondary', color: 'info', className: 'bg-badge-info' },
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
