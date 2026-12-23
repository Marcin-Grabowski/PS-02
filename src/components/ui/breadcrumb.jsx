import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { Icon } from '@/components/ui/icon.jsx'
import chevronRightIcon from '@/assets/icons/chevron-right.svg'
import homeIcon from '@/assets/icons/home.svg'
import home16Icon from '@/assets/icons/home-16.svg'
import { cn } from '@/lib/utils'

// Base: shadcn (base-vega) Breadcrumb, Figma layer: Breadcrumb / Item (body/md/regular, 16 px gap, chevron_right 24
// px, hover link-hover, disabled text/disabled, focus 2 px ring).
// The text size is set on <li>, the color on <ol> and the elements inside.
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
 * Figma: Breadcrumb / Item (default, hover, disabled). `disabled` = a page that does not exist yet: the ARIA
 * disabled link pattern (span role="link" aria-disabled), color text/disabled, no interaction.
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

/** Figma: Breadcrumb / Item, state=current: primary color, not a link (aria-current="page"). */
function BreadcrumbPage({ className, ...props }) {
  return <span data-slot="breadcrumb-page" aria-current="page" className={cn(ITEM_LAYOUT, className)} {...props} />
}

/**
 * Figma: Breadcrumb / Item, state=separator (chevron_right 24 px, color/icon/primary). Sits in the previous item's
 * <li> (not as its own <li>), so that it is never left alone at the start of a line when wrapping.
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
 * Figma: Breadcrumb / Item, show-icon / show-label (16 px home icon before the label, e.g. on mobile instead of
 * text; a hidden label stays in the DOM for screen readers) and state=home-icon (`iconOnly`: a lone 24 px icon as
 * a link, the label goes to aria-label). With `showLabel` the gap is 4 px.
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
