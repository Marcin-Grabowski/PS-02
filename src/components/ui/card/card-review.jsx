import { cn } from '@/lib/utils'
import { Rating } from '@/components/ui/rating.jsx'
import avatarBg from '@/assets/images/avatar-bg.svg'
import googleLogoSource from '@/assets/images/google-logo-source.svg'

/** Inicjały do awatara z „Marta K.” → „MK” (pierwsze litery dwóch pierwszych słów). */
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
 * Card / Review z Figmy: opinia z Google (awatar z inicjałami, imię, opcjonalny opis, logo źródła,
 * gwiazdki, treść), stany default (cień shadow/sm) i hover (cień shadow/md). Treść nigdy się nie
 * ucina: karta rośnie razem z tekstem, a wysokość (w karuzeli co najmniej 240 px, równa dla
 * wszystkich kart) wyznacza rodzic. Figma ma tu `button`, ale bez zdefiniowanej akcji, więc karta
 * to `article`.
 * - `name` to imię autora, np. „Marta K.”; z niego powstają inicjały (`initials` je nadpisuje);
 * - `meta` (kurs albo rola, w Figmie show-meta) jest opcjonalna;
 * - `rating` to liczba gwiazdek 1–5, `text` to treść opinii.
 */
export function CardReview({ name, meta, rating = 5, text, initials, className, ...props }) {
  return (
    <article
      data-slot="card-review"
      className={cn(
        'flex h-full flex-col gap-5 rounded-2xl bg-card p-6 shadow-sm transition-shadow hover:shadow-md',
        className,
      )}
      {...props}
    >
      <header className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="relative flex size-10 shrink-0 items-center justify-center text-body-sm text-white"
        >
          <img src={avatarBg} alt="" width="40" height="40" className="absolute inset-0 size-full" />
          <span className="relative">{initials ?? getInitials(name)}</span>
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="truncate text-body-sm font-semibold text-foreground">{name}</p>
          {meta && <p className="truncate text-xs text-muted-foreground">{meta}</p>}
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
    </article>
  )
}
