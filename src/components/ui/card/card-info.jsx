import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'

/** The card background depends on the section background: on-gradient on a dark one, white (1 px border, no shadow;
   shadow/sm on mobile) on a light one. */
const cardInfoVariants = cva('flex flex-col gap-5 rounded-2xl p-6', {
  variants: {
    background: {
      'on-gradient': 'bg-on-gradient text-white',
      // Figma: on a light section the card has no background or shadow, only a 1 px border (Section / Audience
      // 8468:15861); on mobile it stays a white card with a shadow.
      // Figma (Section / Enrollment, Funding and Cooperation steps): step card with no background, border or shadow,
      // centered, title 18/28; on mobile it stays a white card with a shadow, text left aligned.
      plain:
        'items-center rounded-xl text-center text-foreground max-sm:items-start max-sm:rounded-2xl max-sm:bg-card max-sm:text-left max-sm:shadow-sm [&_h3]:text-lg',
      white: 'rounded-xl border border-border text-foreground max-sm:rounded-2xl max-sm:border-0 max-sm:bg-card max-sm:shadow-sm',
      // Figma (Section / Audience): card with no background or shadow, 1 px border and 12 px radius.
      outline: 'rounded-xl border border-border text-foreground',
    },
  },
  defaultVariants: {
    background: 'on-gradient',
  },
})

/**
 * Card from Figma (Background=On gradient or White; other backgrounds will come with the sections that use them):
 * icon in a Wrapper (soft, brand, md), title (subtitle/semibold) and description (body/md/regular).
 * `icon` is an SVG file URL. Instead of an icon there can be a `number` (sign-up step card: h4/medium number in
 * the same Wrapper); it is decorative (aria-hidden), because the order of steps comes from the ordered list.
 * `description` may contain links. The title is an h3, so the card belongs in a section with an h2 heading.
 * `iconSize` is the icon size in px (default 24; 32 in training topic cards).
 * `category` is the color of the icon or number box (course category); without it, the brand color.
 * The parent sets the width.
 */
export function CardInfo({ background, category = 'brand', icon, iconSize = 24, number, title, description, className, ...props }) {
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
          <Icon src={icon} size={iconSize} />
        )}
      </Wrapper>
      <div className="flex flex-col gap-3">
        <h3 className="text-subtitle font-semibold">{title}</h3>
        <p className="text-body-md">{description}</p>
      </div>
    </div>
  )
}
