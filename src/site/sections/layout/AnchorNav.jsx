import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

// Przypięty nagłówek (80 px) i ten pasek (56 px) zasłaniają górne 136 px ekranu. „Bieżąca sekcja” to
// pierwsza z listy, która sięga pasa między dolną krawędzią paska a środkiem ekranu.
const COVERED_TOP = 136

// Figma: Anchor Nav / Link. default, hover (semibold, kolor link-hover), active (kolor link-hover) i focus
// (obwódka 2 px color/ring, wewnątrz linku, bo menu przewija się poziomo i przycina to, co wystaje).
// Stan disabled dojdzie razem z sekcją, która go użyje. Szerokość linku daje niewidoczna kopia napisu
// w wadze regular (`before`), a widoczny napis jest wyśrodkowany nad nią, więc pogrubienie na hover
// nie przesuwa sąsiednich linków.
const LINK_CLASS = cn(
  'relative flex items-center rounded-sm px-3 py-4 text-body-md whitespace-nowrap transition-colors',
  'before:invisible before:content-[attr(data-label)]',
  'hover:text-link-hover hover:*:font-semibold aria-[current=location]:text-link-hover',
  'outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring',
)

/**
 * Figma: Section / Anchor nav (Anchor Nav: pasek 56 px na pełną szerokość, tło strony, dolna linia
 * color/border/default i cień shadow/sm, linki body/md/regular, odstęp między napisami 24 px, pasek 16 px nad i pod). Linki leżą w kontenerze strony
 * (max 1280 px, wyśrodkowanym, z marginesem 20 / 40 / 80 px), a pierwszy napis zaczyna się na jego lewej
 * krawędzi. Pole kliknięcia linku jest większe od napisu (12 × 16 px wokół), żeby miało 56 px wysokości.
 * `items` to lista { id, label }: `id` to id sekcji na stronie, do której link przewija.
 * - Pasek jest przyklejony pod stałym nagłówkiem (sticky top-20), więc musi być bezpośrednim dzieckiem
 *   <main>. 80 px „odstępu u góry” z Figmy to zapas pod nagłówek w prototypie, tu załatwia go top-20.
 * - Od `lg` pasek leży na górnym paddingu następnej sekcji (-mb-14), tak jak w Figmie, gdzie sekcje po
 *   nim mają padding/section/y-under-nav (160 px). Następna sekcja musi więc mieć u góry co najmniej 56 px.
 * - Linki, do których nie ma jeszcze sekcji o danym id, nic nie robią (adres dostaje tylko #id).
 * - Gdy linki nie mieszczą się w szerokości, menu przewija się poziomo.
 * - Na mobile (poniżej `sm`) menu jest ukryte.
 */
export default function AnchorNav({ items }) {
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    const visible = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target.id)
          else visible.delete(target.id)
        }
        setActiveId(items.find(({ id }) => visible.has(id))?.id ?? null)
      },
      { rootMargin: `-${COVERED_TOP}px 0px -50% 0px` },
    )
    for (const { id } of items) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [items])

  return (
    <nav
      aria-label="Sekcje strony"
      data-slot="anchor-nav"
      className="sticky top-20 z-40 max-sm:hidden bg-page shadow-sm after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border lg:-mb-14"
    >
      <div className="section-gutter overflow-x-auto scrollbar-none">
        <ul className="section-container mx-auto flex min-w-max items-center [&>li:first-child]:-ml-3">
          {items.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                data-label={label}
                aria-current={activeId === id ? 'location' : undefined}
                className={LINK_CLASS}
              >
                <span className="absolute inset-0 flex items-center justify-center">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
