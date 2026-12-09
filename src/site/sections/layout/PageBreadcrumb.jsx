import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb.jsx'

/**
 * Pasek okruszków nad treścią podstrony (każda podstrona poza stroną główną). `items` to lista
 * { label, href, disabled }; ostatni element to bieżąca strona (bez linku), a `disabled` (bez `href`)
 * oznacza stronę, której jeszcze nie ma. Odstępy (pt-20 nad paskiem, 32 / 56 px pod nim) są stąd, więc
 * pierwsza sekcja pod nim nie ma już górnego paddingu (pt-0).
 */
export default function PageBreadcrumb({ items }) {
  return (
    <div className="section-gutter flex flex-col items-center pt-20 pb-8 lg:pb-14">
      <div className="section-container">
        <Breadcrumb>
          <BreadcrumbList>
            {items.map(({ label, href, disabled }, index) => {
              const isLast = index === items.length - 1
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
