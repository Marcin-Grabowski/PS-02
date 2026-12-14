import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'
import alarmIcon from '@/assets/icons/alarm.svg'
import calendarMonthIcon from '@/assets/icons/calendar-month.svg'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'
import locationOnIcon from '@/assets/icons/location-on.svg'

// Figma: wersj=important to `row` (wiersze meta obok siebie, z zawijaniem), a wersj=dwa to `stacked` (jeden pod
// drugim). Klasy tekstu są wpisane w całości, bo `cn` traktuje `text-body-sm` i `text-foreground` jak jedną grupę
// i usunąłby rozmiar. Link na kartach ma zawsze 400, także gdy makieta nadpisuje go na medium.
const META_CLASS = {
  // Mobile (Figma 8513:6417): wiersze jeden pod drugim; od `sm` w rzędzie z zawijaniem.
  row: 'flex flex-col items-start gap-2 text-body-sm text-foreground sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-4',
  stacked: 'flex flex-col items-start gap-2 text-body-sm text-foreground',
}

/** Wiersz z ikoną 20 px w ramce 24 px (Figma: marker + body/sm/regular; termin ma body/md). */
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
 * Card / Course z Figmy, stany default (cień shadow/sm) i hover (karta 4 px wyżej, cień shadow/lg; tylko gdy podano `href`). Każdy element
 * poza tytułem jest opcjonalny (show icon, badge, description, meta, link w Figmie):
 * - `icon` (adres pliku SVG, 32 px) w Wrapperze; `category` to jego kolor (grafika-3d, dtp-i-druk,
 *   web-i-ux, grafika-i-marketing), bez niego ikona jest w kolorze marki;
 * - `badge` to gotowy element w prawym górnym rogu, np.
 *   <Badge variant="default" size="sm" color="dtp-i-druk" className="font-normal">Kurs roczny</Badge>;
 * - `date` (termin, body/md), `duration` i `location` (body/sm) to wiersze meta;
 * - `variant` to układ meta: `row` (domyślnie) albo `stacked` (lista kursów krótkich);
 * - Gdy podano `href`, cała karta jest linkiem z nazwą zawierającą tytuł kursu, a napis „Zobacz program”
 *   ma styl Link z Figmy (variant link): magenta, a po najechaniu na sam napis linia 2 px pod tekstem
 *   (najechanie na resztę karty zmienia tylko cień).
 * Poziom nagłówka (h3) zakłada umieszczenie karty w sekcji z nagłówkiem h2.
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
      aria-label={href ? `${linkLabel} kursu ${title}` : undefined}
      data-slot="card-course"
      className={cn(
        'group relative flex flex-col gap-8 rounded-2xl bg-card p-6 shadow-sm',
        // Figma: state=hover to karta 4 px wyżej (y 4 → 0) z cieniem shadow/lg; tylko karta-link.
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
