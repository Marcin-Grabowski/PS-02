import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'

/**
 * The card background depends on the section background (names from Figma): grey on white, white on grey,
 * on-gradient on dark; outline is a bordered card with no background (Media split). Despite the names, grey is a
 * white card with shadow/sm (color/bg/card), and white is color/bg/background (#fafafa, the page token), without a
 * shadow.
 */
const cardStatVariants = cva('flex items-center gap-3 rounded-2xl p-3', {
  variants: {
    background: {
      grey: 'bg-card text-foreground shadow-sm',
      white: 'bg-page text-foreground',
      'on-gradient': 'bg-on-gradient text-white',
      // Figma (Media split, content=cards): card with no background or shadow, 1 px border, Wrapper sm and body/sm
      // text.
      outline: 'rounded-xl border border-border p-4 text-foreground',
      // Figma (Media split: Czego się nauczysz, Ścieżki zawodowe): no border or padding (just the Wrapper sm and
      // text). Mobile: 72 px card (radius xl, padding 16, white background, no shadow), as in Figma 8532:4417.
      plain: 'p-0 text-foreground max-sm:rounded-xl max-sm:bg-card max-sm:p-4',
    },
  },
  defaultVariants: {
    background: 'grey',
  },
})

/**
 * A card with one fact about the school (e.g. "28 lat" + "Uczymy grafiki od 1998 roku"). In Figma this component
 * is called Card / Highlight: an icon in a Wrapper (soft, brand, md) and two lines of text (body/md/semibold +
 * caption/regular). `icon` is an SVG file URL (`iconSize` in px, default 24, e.g. 32 for icons drawn at 32 px,
 * like globe); without it the card has no icon. `category` is the Wrapper color: brand (default) or a course
 * category (grafika-3d, dtp-i-druk, web-i-ux, grafika-i-marketing). `compactOnMobile` gives the "Card / Highlight
 * - mobile" variant from Figma on mobile (40 px Wrapper, 64 px card). The parent sets the width (in Figma the card
 * is 240 px by default).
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
