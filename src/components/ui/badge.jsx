import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * Badge from Figma: variant default (solid background), secondary (light background), outline (1 px border), ghost
 * (text only, e.g. a section eyebrow) or destructive (error, neutral only), size default (24 px, py-1) or sm (20
 * px, py-0.5), text text-xs/regular; ghost is bold uppercase (compoundVariants), neutral on a light background,
 * white on a dark one. Color: 4 course categories, important, info, neutral and white (dark backgrounds only; not
 * for destructive).
 * The outline border is an `outline` with a negative offset (not a `border`), so the height stays 24 / 20 px as in
 * Figma.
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
      // Text color (…/fg); in default and destructive it is overridden by the compoundVariants below.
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
      // default: accent + text on accent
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
      // secondary: light background (text from color)
      { variant: 'secondary', color: 'grafika-3d', className: 'bg-cat-3d' },
      { variant: 'secondary', color: 'dtp-i-druk', className: 'bg-cat-dtp' },
      { variant: 'secondary', color: 'web-i-ux', className: 'bg-cat-web' },
      { variant: 'secondary', color: 'grafika-i-marketing', className: 'bg-cat-marketing' },
      { variant: 'secondary', color: 'important', className: 'bg-badge-important' },
      { variant: 'secondary', color: 'info', className: 'bg-badge-info' },
      { variant: 'secondary', color: 'neutral', className: 'bg-badge-neutral' },
      { variant: 'secondary', color: 'white', className: 'bg-badge-white text-badge-white-accent-foreground' },
      // outline: border in the text color (neutral: separate border token)
      { variant: 'outline', color: 'grafika-3d', className: 'outline-cat-3d-foreground' },
      { variant: 'outline', color: 'dtp-i-druk', className: 'outline-cat-dtp-foreground' },
      { variant: 'outline', color: 'web-i-ux', className: 'outline-cat-web-foreground' },
      { variant: 'outline', color: 'grafika-i-marketing', className: 'outline-cat-marketing-foreground' },
      { variant: 'outline', color: 'important', className: 'outline-badge-important-foreground' },
      { variant: 'outline', color: 'info', className: 'outline-badge-info-foreground' },
      { variant: 'outline', color: 'neutral', className: 'outline-badge-neutral-border' },
      { variant: 'outline', color: 'white', className: 'outline-badge-white-foreground' },
      // ghost: always bold uppercase, in both sizes
      { variant: 'ghost', className: 'font-bold tracking-[0.5px] uppercase' },
      // destructive: independent of color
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
