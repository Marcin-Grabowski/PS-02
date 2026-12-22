import { useEffect } from 'react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb.jsx'
import { SITE_URL } from '@/lib/site-meta.js'
import { cn } from '@/lib/utils'
import { HOME_PATH } from '@/site/routes.js'

const HOME_CRUMB = { label: 'Strona główna', href: HOME_PATH }

/**
 * BreadcrumbList (schema.org) dla widocznych okruszków; ukrytych Google nie chce w danych. Pozycje `disabled`
 * wypadają, a bieżąca strona (ostatnia) nie ma `item`.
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
 * Pasek okruszków nad treścią podstrony (każda podstrona poza stroną główną). „Strona główna” jest zawsze
 * pierwsza i dokłada ją komponent, więc `items` zaczyna się od pierwszego poziomu pod nią: lista
 * { label, href, disabled }; ostatni element to bieżąca strona (bez linku), a `disabled` (bez `href`)
 * oznacza stronę, której jeszcze nie ma. Odstępy (pt-20 nad paskiem, na mobile pt-24, czyli 96 px od góry i 16 px pod nagłówkiem
 * strony; 32 / 56 px pod nim, na mobile 0, dopóki okruszki są ukryte: po ich włączeniu usunąć max-sm:pb-0) są stąd, więc
 * pierwsza sekcja pod nim nie ma już górnego paddingu (pt-0). `visible` pokazuje okruszki (domyślnie ukryte). `className` nadpisuje odstępy, gdy hero w
 * Figmie ma inne (lista kursów: 96 px nad okruszkami).
 */
export default function PageBreadcrumb({ items, visible = false, className }) {
  const crumbs = [HOME_CRUMB, ...items]
  // Napis, a nie obiekt: `items` to nowa tablica przy każdym renderze, więc efekt rusza tylko przy zmianie treści.
  const jsonLd = visible ? breadcrumbJsonLd(crumbs) : null

  useEffect(() => {
    if (!jsonLd) return
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = jsonLd
    document.head.append(script)
    return () => script.remove()
  }, [jsonLd])
  return (
    <div
      className={cn(
        'section-gutter flex flex-col items-center pt-20 pb-8 max-sm:pt-24 lg:pb-14',
        // Widoczne okruszki mają 16 px odstępu pod nagłówkiem strony (80 px) także od `sm`, jak na mobile.
        visible ? 'sm:pt-24' : 'max-sm:pb-0',
        className,
      )}
    >
      {/* Okruszki są domyślnie ukryte na wszystkich stronach (decyzja z 17.12); `visible` pokazuje je na wybranej
          (artykuł bloga). Ukryte okruszki zostawiają odstępy, żeby treść nie weszła pod nagłówek. */}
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
