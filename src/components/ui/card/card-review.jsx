import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback } from '@/components/ui/avatar.jsx'
import { Card } from '@/components/ui/card.jsx'
import { Rating } from '@/components/ui/rating.jsx'
import avatarBg from '@/assets/images/avatar-bg.svg'
import googleLogoSource from '@/assets/images/google-logo-source.svg'

/** Avatar initials: "Marta K." → "MK" (first letters of the first two words). */
function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

/**
 * Card / Review from Figma: a Google review (initials avatar, name, optional description, source logo, stars,
 * text), states default (shadow/sm) and hover (shadow/lg instead of Figma's shadow/md). The text is never
 * truncated: the card grows with it, and the parent sets the height (at least 240 px in the carousel, equal for
 * all cards). Figma has a `button` here but no defined action, so the card is an `article`.
 * - `name` is the author's name, e.g. "Marta K."; the initials come from it (`initials` overrides them);
 * - `meta` (course or role, show-meta in Figma) is optional;
 * - `rating` is the number of stars 1–5, `text` is the review text.
 */
export function CardReview({ name, meta, rating = 5, text, initials, className, ...props }) {
  return (
    <Card
      role="article"
      data-slot="card-review"
      className={cn(
        'h-full gap-5 rounded-2xl p-6 shadow-sm ring-0 transition-shadow hover:shadow-lg',
        className,
      )}
      {...props}
    >
      <header className="flex items-center gap-2">
        <Avatar aria-hidden="true" className="size-10 after:hidden">
          <img src={avatarBg} alt="" width="40" height="40" className="absolute inset-0 size-full" />
          <AvatarFallback className="relative bg-transparent text-body-sm text-white">
            {initials ?? getInitials(name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="truncate text-body-sm font-semibold text-foreground">{name}</p>
          {meta && <p className="truncate text-xs text-muted-foreground max-sm:wrap-break-word max-sm:whitespace-normal">{meta}</p>}
        </div>
        <img
          src={googleLogoSource}
          alt=""
          width="64"
          height="20.1287"
          className="h-5 w-16 shrink-0 self-end"
        />
      </header>
      <Rating value={rating} />
      <p className="text-body-md text-foreground">{text}</p>
    </Card>
  )
}
