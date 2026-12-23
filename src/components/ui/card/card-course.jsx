import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'
import alarmIcon from '@/assets/icons/alarm.svg'
import calendarMonthIcon from '@/assets/icons/calendar-month.svg'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'
import locationOnIcon from '@/assets/icons/location-on.svg'

// Figma: wersj=important is `row` (meta rows side by side, wrapping), and wersj=dwa is `stacked` (one under the
// other). Links on cards are always weight 400, even when the mockup overrides them to medium.
const META_CLASS = {
  // Mobile (Figma 8513:6417): rows one under another; from `sm` in a wrapping row.
  row: 'flex flex-col items-start gap-2 text-body-sm text-foreground sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-4',
  stacked: 'flex flex-col items-start gap-2 text-body-sm text-foreground',
}

/** A row with a 20 px icon in a 24 px box (Figma: marker + body/sm/regular; the date uses body/md). */
function MetaItem({ icon, className, children }) {
  return (
    <li className={cn('flex items-center gap-1', className)}>
      <span className="flex size-6 shrink-0 items-center justify-center text-icon-brand">
        <Icon src={icon} size={20} />
      </span>
      {children}
    </li>
  )
}

/**
 * Card / Course from Figma, states default (shadow/sm) and hover (card 4 px higher, shadow/lg; only when `href` is
 * given). Every element except the title is optional (show icon, badge, description, meta, link in Figma):
 * - `icon` (SVG file URL, 32 px) in a Wrapper; `category` is its color (grafika-3d, dtp-i-druk, web-i-ux,
 *   grafika-i-marketing), without it the icon uses the brand color;
 * - `badge` is a ready element in the top right corner, e.g. <Badge variant="default" size="sm"
 *   color="dtp-i-druk">Kurs roczny</Badge>;
 * - `date` (body/md), `duration` and `location` (body/sm) are the meta rows;
 * - `variant` is the meta layout: `row` (default) or `stacked` (short course list);
 * - When `href` is given, the whole card is a link whose name contains the course title, and the "Zobacz program"
 *   label has the Figma Link style (variant link): magenta, with a 2 px underline when the label itself is hovered
 *   (hovering the rest of the card only changes the shadow).
 * The heading level (h3) assumes the card sits in a section with an h2 heading.
 */
export function CardCourse({
  category,
  icon,
  badge,
  title,
  description,
  date,
  duration,
  location,
  href,
  linkLabel = 'Zobacz program',
  variant = 'row',
  className,
  ...props
}) {
  const Card = href ? 'a' : 'article'

  return (
    <Card
      href={href || undefined}
      data-slot="card-course"
      className={cn(
        'group relative flex flex-col gap-8 rounded-2xl bg-card p-6 shadow-sm',
        // Figma: state=hover is the card 4 px higher (y 4 → 0) with shadow/lg; link cards only.
        href && 'transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring',
        className,
      )}
      {...props}
    >
      <div className="flex flex-1 flex-col gap-6">
        {(icon || badge) && (
          <div className="flex items-start justify-between">
            {icon && (
              <Wrapper type="soft" color={category} size="md">
                <Icon src={icon} size={32} />
              </Wrapper>
            )}
            {badge && <div className="ml-auto flex">{badge}</div>}
          </div>
        )}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 text-foreground">
            <h3 className="text-h4">{title}</h3>
            {description && <p className="text-body-md">{description}</p>}
          </div>
          {(date || duration || location) && (
            <ul className={META_CLASS[variant]}>
              {date && (
                <MetaItem icon={calendarMonthIcon} className="text-body-md">
                  {date}
                </MetaItem>
              )}
              {duration && <MetaItem icon={alarmIcon}>{duration}</MetaItem>}
              {location && <MetaItem icon={locationOnIcon}>{location}</MetaItem>}
            </ul>
          )}
        </div>
      </div>
      {href && (
        <span
          className={cn(
            buttonVariants({ variant: 'link', size: 'link' }),
            'self-start decoration-2',
          )}
        >
          {linkLabel}
          <Icon src={chevronRightIcon} />
        </span>
      )}
    </Card>
  )
}
