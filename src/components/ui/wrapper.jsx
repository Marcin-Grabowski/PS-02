import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * Wrapper from Figma: a square icon box (type × color × size). The icon (<Icon />) inherits the box's text color,
 * so the color is set only here.
 * Implemented colors: brand, inverse, neutral and the four course categories (type=soft); status colors (error,
 * success, …) will come with the sections that use them.
 */
const wrapperVariants = cva('inline-flex shrink-0 items-center justify-center', {
  variants: {
    // Figma: size/control/sm|md|lg (32, 40, 48 px) and 56 px; radius/lg for xs and sm, radius/xl for md and lg
    size: {
      xs: 'size-8 rounded-lg',
      sm: 'size-10 rounded-lg',
      md: 'size-12 rounded-xl',
      lg: 'size-14 rounded-xl',
    },
    type: {
      soft: '',
      solid: '',
      outline: 'border',
      new: 'bg-white',
    },
    color: {
      brand: '',
      inverse: '',
      neutral: '',
      'grafika-3d': '',
      'dtp-i-druk': '',
      'web-i-ux': '',
      'grafika-i-marketing': '',
    },
  },
  compoundVariants: [
    { type: 'soft', color: 'grafika-3d', className: 'bg-cat-3d text-cat-3d-foreground' },
    { type: 'soft', color: 'dtp-i-druk', className: 'bg-cat-dtp text-cat-dtp-foreground' },
    { type: 'soft', color: 'web-i-ux', className: 'bg-cat-web text-cat-web-foreground' },
    {
      type: 'soft',
      color: 'grafika-i-marketing',
      className: 'bg-cat-marketing text-cat-marketing-foreground',
    },
    { type: 'soft', color: 'brand', className: 'bg-icon-brand-bg text-icon-brand' },
    { type: 'soft', color: 'neutral', className: 'bg-muted text-foreground' },
    { type: 'solid', color: 'brand', className: 'bg-icon-brand text-white' },
    { type: 'solid', color: 'inverse', className: 'bg-foreground text-background' },
    { type: 'outline', color: 'brand', className: 'border-icon-brand text-icon-brand' },
    { type: 'new', color: 'brand', className: 'text-icon-brand' },
  ],
  defaultVariants: {
    type: 'new',
    color: 'brand',
    size: 'xs',
  },
})

export function Wrapper({ type, color, size, className, children, ...props }) {
  return (
    <span data-slot="wrapper" className={cn(wrapperVariants({ type, color, size }), className)} {...props}>
      {children}
    </span>
  )
}

export { wrapperVariants }
