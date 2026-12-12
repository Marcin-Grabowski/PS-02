import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb.jsx'
import { cn } from '@/lib/utils'
import { HOME_PATH } from '@/site/routes.js'

const HOME_CRUMB = { label: 'Strona główna', href: HOME_PATH }

/**
 * Pasek okruszków nad treścią podstrony (każda podstrona poza stroną główną). „Strona główna” jest zawsze
 * pierwsza i dokłada ją komponent, więc `items` zaczyna się od pierwszego poziomu pod nią: lista
 * { label, href, disabled }; ostatni element to bieżąca strona (bez linku), a `disabled` (bez `href`)
 * oznacza stronę, której jeszcze nie ma. Odstępy (pt-20 nad paskiem, 32 / 56 px pod nim) są stąd, więc
 * pierwsza sekcja pod nim nie ma już górnego paddingu (pt-0). `className` nadpisuje odstępy, gdy hero w
 * Figmie ma inne (lista kursów: 96 px nad okruszkami).
 */
export default function PageBreadcrumb({ items, className }) {
  const crumbs = [HOME_CRUMB, ...items]
  return (
    <div className={cn('section-gutter flex flex-col items-center pt-20 pb-8 lg:pb-14', className)}>
      <div className="section-container">
        <Breadcrumb>
          <BreadcrumbList>
            {crumbs.map(({ label, href, disabled }, index) => {
              const isLast = index === crumbs.length - 1
              return (
                <BreadcrumbItem key={label}>
                  {isLast ? (
                    <BreadcrumbPage>{label}</BreadcrumbPage>
                  ) : (
                    <>
                      <BreadcrumbLink href={disabled ? undefined : href} disabled={disabled}>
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
