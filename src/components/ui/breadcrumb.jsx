import { cn } from '@/lib/utils'
import { Icon } from '@/components/ui/icon.jsx'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'
import homeIcon from '@/assets/icons/home.svg'
import home16Icon from '@/assets/icons/home-16.svg'

// Uwaga: `cn` traktuje `text-body-*` i `text-<kolor>` jako tę samą grupę i jedno z nich gubi,
// dlatego rozmiar tekstu ustawia <li>, a kolor element w środku.
const focusRing =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring'

/** Figma: Breadcrumb / Item, state=separator (chevron_right 24 px, color/icon/primary). */
export function BreadcrumbSeparator() {
  return <Icon src={chevronRightIcon} />
}

/**
 * Figma: Breadcrumb / Item (shadcn BreadcrumbLink / BreadcrumbPage), tekst body/md/regular.
 * - default: link w kolorze tekstu; hover (stan CSS) zmienia tylko kolor na link-hover;
 * - `current`: bieżąca strona (aria-current="page", bez linku);
 * - `disabled`: kolor text/disabled, bez linku;
 * - `showIcon` / `showLabel` (Figma: show-icon, show-label): ikona domu 16 px przed etykietą,
 *   np. na mobile zamiast tekstu; ukryta etykieta zostaje w DOM dla czytników ekranu.
 *   Gdy są oba, odstęp 4 px (w Figmie go nie ma, ikona dotykałaby tekstu);
 * - `homeIcon` (Figma: state=home-icon): sama ikona domu 24 px jako link, etykieta idzie do aria-label.
 * W Figmie ikona w stanie current ma kolor hover (#96367B), a tekst kolor podstawowy, więc tak jest tu.
 */
export function BreadcrumbItem({ label, href, current, disabled, homeIcon: isHomeIcon, showIcon, showLabel = true }) {
  if (isHomeIcon) {
    return (
      <a
        href={href}
        aria-label={label}
        className={cn('inline-flex size-6 items-center justify-center transition-colors hover:text-link-hover', focusRing)}
      >
        <Icon src={homeIcon} />
      </a>
    )
  }

  const content = (
    <>
      {showIcon && <Icon src={home16Icon} size={16} className={current ? 'text-link-hover' : undefined} />}
      {showLabel ? label : <span className="sr-only">{label}</span>}
    </>
  )
  const layout = 'inline-flex h-6 items-center justify-center gap-1'

  if (current) {
    return (
      <span aria-current="page" className={layout}>
        {content}
      </span>
    )
  }
  if (disabled) {
    return (
      <span aria-disabled="true" className={cn(layout, 'text-disabled')}>
        {content}
      </span>
    )
  }
  return (
    <a href={href} className={cn(layout, 'transition-colors hover:text-link-hover', focusRing)}>
      {content}
    </a>
  )
}

/**
 * Figma: Breadcrumb (shadcn Breadcrumb): `items` to lista { label, href, disabled, homeIcon,
 * showIcon, showLabel, className }; ostatni element to zawsze bieżąca strona. Okruszki są oddzielone
 * separatorem, odstęp 16 px (Utilities/Spacing/4); `flex-wrap` zawija je zamiast wypychać stronę
 * przy 320 px. `className` elementu trafia do <li> i pozwala zmienić rozmiar tekstu (np. text-body-sm).
 */
export function Breadcrumb({ items, className }) {
  return (
    <nav aria-label="Okruszki" className={className}>
      <ol className="flex flex-wrap items-center gap-4 text-foreground">
        {items.map(({ className: itemClassName, ...item }, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.label} className={cn('flex items-center gap-4 text-body-md', itemClassName)}>
              <BreadcrumbItem {...item} current={isLast} />
              {!isLast && <BreadcrumbSeparator />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
