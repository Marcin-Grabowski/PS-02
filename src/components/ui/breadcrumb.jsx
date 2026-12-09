import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { Icon } from '@/components/ui/icon.jsx'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'
import homeIcon from '@/assets/icons/home.svg'
import home16Icon from '@/assets/icons/home-16.svg'
import { cn } from '@/lib/utils'

// Baza: shadcn (base-vega) Breadcrumb, warstwa Figmy: Breadcrumb / Item (body/md/regular, odstęp 16 px,
// chevron_right 24 px, hover link-hover, disabled text/disabled, focus 2 px ring).
// Uwaga: `cn` traktuje `text-body-*` i `text-<kolor>` jako tę samą grupę i jedno z nich gubi,
// dlatego rozmiar tekstu ustawia <li>, a kolor <ol> i elementy w środku.
const FOCUS_RING =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring'
const ITEM_LAYOUT = 'inline-flex h-6 items-center justify-center gap-1'

function Breadcrumb({ className, ...props }) {
  return <nav aria-label="Okruszki" data-slot="breadcrumb" className={cn(className)} {...props} />
}

function BreadcrumbList({ className, ...props }) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn('flex flex-wrap items-center gap-4 wrap-break-word text-foreground', className)}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn('inline-flex items-center gap-4 text-body-md', className)}
      {...props}
    />
  )
}

/**
 * Figma: Breadcrumb / Item (default, hover, disabled). `disabled` = strona, której jeszcze nie ma:
 * wzorzec ARIA wyłączonego linku (span role="link" aria-disabled), kolor text/disabled, bez interakcji.
 */
function BreadcrumbLink({ className, render, disabled, ...props }) {
  return useRender({
    defaultTagName: disabled ? 'span' : 'a',
    props: mergeProps(
      disabled
        ? { role: 'link', 'aria-disabled': 'true', className: cn('text-disabled', className) }
        : { className: cn('transition-colors hover:text-link-hover', FOCUS_RING, className) },
      props,
    ),
    render,
    state: {
      slot: 'breadcrumb-link',
    },
  })
}

/** Figma: Breadcrumb / Item, state=current: kolor podstawowy, bez linku (aria-current="page"). */
function BreadcrumbPage({ className, ...props }) {
  return <span data-slot="breadcrumb-page" aria-current="page" className={cn(ITEM_LAYOUT, className)} {...props} />
}

/**
 * Figma: Breadcrumb / Item, state=separator (chevron_right 24 px, color/icon/primary). Stoi w <li>
 * poprzedniego elementu (nie jako osobny <li>), żeby przy zawijaniu nie zostawał sam na początku wiersza.
 */
function BreadcrumbSeparator({ children, className, ...props }) {
  return (
    <span
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn('inline-flex', className)}
      {...props}
    >
      {children ?? <Icon src={chevronRightIcon} />}
    </span>
  )
}

/**
 * Figma: Breadcrumb / Item, show-icon / show-label (ikona domu 16 px przed etykietą, np. na mobile
 * zamiast tekstu; ukryta etykieta zostaje w DOM dla czytników ekranu) oraz state=home-icon
 * (`iconOnly`: sama ikona 24 px jako link, etykieta idzie do aria-label). Z `showLabel` odstęp 4 px.
 */
function BreadcrumbHome({ className, children, iconOnly, showLabel = true, ...props }) {
  if (iconOnly) {
    return (
      <BreadcrumbLink
        aria-label={children}
        className={cn('inline-flex size-6 items-center justify-center hover:text-icon-brand', className)}
        {...props}
      >
        <Icon src={homeIcon} />
      </BreadcrumbLink>
    )
  }
  return (
    <BreadcrumbLink className={cn(ITEM_LAYOUT, className)} {...props}>
      <Icon src={home16Icon} size={16} />
      {showLabel ? children : <span className="sr-only">{children}</span>}
    </BreadcrumbLink>
  )
}

export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbHome }
