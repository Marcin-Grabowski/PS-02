import { useEffect } from 'react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb.jsx'
import { addJsonLd, useServerHead } from '@/lib/head.js'
import { SITE_URL } from '@/lib/site-meta.js'
import { cn } from '@/lib/utils'
import { HOME_PATH } from '@/site/routes.js'

const HOME_CRUMB = { label: 'Strona główna', href: HOME_PATH }

/**
 * BreadcrumbList (schema.org) for visible breadcrumbs; Google does not want hidden ones in the data. `disabled`
 * items are left out, and the current page (the last) has no `item`.
 */
const breadcrumbJsonLd = (crumbs) => {
  const items = crumbs.filter(({ disabled }) => !disabled)
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ label, href }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: label,
      ...(index < items.length - 1 && { item: `${SITE_URL}${href}` }),
    })),
  })
}

/**
 * Breadcrumb bar above page content (every page except the home page). "Strona główna" is always first and the
 * component adds it, so `items` starts at the first level below it: a list of { label, href, disabled }; the last
 * element is the current page (no link), and `disabled` (without `href`) marks a page that does not exist yet. The
 * spacing (pt-20 above the bar, pt-24 on mobile, i.e. 96 px from the top and 16 px below the page header; 32 / 56
 * px below it, 0 on mobile while the breadcrumbs are hidden) comes from here, so the first section below has no
 * top padding (pt-0). `visible` shows the breadcrumbs (hidden by default). `className` overrides the spacing when
 * needed. `hero` is for the bar above a hero: the
 * top spacing of the home hero (96 px, 160 px from `lg`) and nothing below.
 */
export default function PageBreadcrumb({ items, visible = false, hero = false, className }) {
  const crumbs = [HOME_CRUMB, ...items]
  // A string, not an object: `items` is a new array on every render, so the effect runs only when the content changes.
  const jsonLd = visible ? breadcrumbJsonLd(crumbs) : null

  const serverHead = useServerHead()
  if (serverHead && jsonLd) serverHead.jsonLd.set('breadcrumb', jsonLd)

  useEffect(() => (jsonLd ? addJsonLd('breadcrumb', jsonLd) : undefined), [jsonLd])
  return (
    <div
      className={cn(
        'section-gutter flex flex-col items-center pt-20 pb-8 max-sm:pt-24 lg:pb-14',
        // Visible breadcrumbs have 16 px spacing below the page header (80 px) from `sm` too, as on mobile.
        visible ? 'sm:pt-24' : 'max-sm:pb-0',
        hero && 'pt-24 pb-0 sm:pt-24 sm:pb-0 lg:pt-40 lg:pb-0',
        className,
      )}
    >
      {/* Breadcrumbs are hidden by default on all pages (decision of 17.12); `visible` shows them on a chosen one
          (blog article). Hidden breadcrumbs keep their spacing, so content does not slide under the header. */}
      <div className={cn('section-container', !visible && 'hidden')}>
        <Breadcrumb>
          <BreadcrumbList className="max-sm:gap-y-5">
            {crumbs.map(({ label, href, disabled }, index) => {
              const isLast = index === crumbs.length - 1
              return (
                <BreadcrumbItem key={label}>
                  {isLast ? (
                    <BreadcrumbPage>{label}</BreadcrumbPage>
                  ) : (
                    <>
                      <BreadcrumbLink
                        href={disabled ? undefined : href}
                        disabled={disabled}
                        className="max-sm:-my-2.5 max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
                      >
                        {label}
                      </BreadcrumbLink>
                      <BreadcrumbSeparator />
                    </>
                  )}
                </BreadcrumbItem>
              )
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  )
}
