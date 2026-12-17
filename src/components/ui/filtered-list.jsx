import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Select } from '@/components/ui/select.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'

/**
 * Figma: List / Courses (5299:118675): filtry, siatka kart (min. 320 px) i przycisk, który odsłania kolejną
 * porcję. Od `lg` filtry są zakładkami (Tabs type=desktop), niżej listą wyboru (Tabs type=mobile, czyli
 * Select variant="pill"). Lista nie zna budowy karty, więc służy różnym kartom.
 * - `label` to nazwa filtrów dla czytnika ekranu;
 * - `filters` to [{ label, pick }]: `pick(items)` zwraca pozycje filtra w kolejności wyświetlania, a bez
 *   `pick` filtr pokazuje wszystkie;
 * - `items`, `getKey(item)` i `renderItem(item)`: dane i karta;
 * - `moreLabel(n)` to napis przycisku, gdzie n to liczba pozycji, które dojdą po kliknięciu;
 * - z `lessLabel` przycisk odsłania od razu wszystkie pozycje, a potem (z tym napisem) zwija do pierwszej porcji.
 * Zmiana filtra wraca do pierwszej porcji. Po „Pokaż kolejne” fokus trafia na pierwszą nową kartę
 * (WCAG 2.4.3 A), a liczbę widocznych pozycji ogłasza `role="status"` (WCAG 4.1.3 AA).
 */
export function FilteredList({ label, filters, items, getKey, renderItem, pageSize = 6, moreLabel, lessLabel }) {
  const [active, setActive] = useState(filters[0].label)
  const [count, setCount] = useState(pageSize)
  const listRef = useRef(null)
  const focusIndex = useRef(null)

  const { pick } = filters.find((filter) => filter.label === active)
  const results = pick ? pick(items) : items
  const visible = results.slice(0, count)
  const hidden = results.length - visible.length
  const next = lessLabel ? hidden : Math.min(pageSize, hidden)
  const canCollapse = Boolean(lessLabel) && !next && results.length > pageSize

  useEffect(() => {
    if (focusIndex.current === null) return
    const item = listRef.current.children[focusIndex.current]
    focusIndex.current = null
    const target = item.querySelector('a[href], button') ?? item
    target.focus()
  }, [count])

  function changeFilter(value) {
    setActive(value)
    setCount(pageSize)
  }

  function showMore() {
    focusIndex.current = visible.length
    setCount(lessLabel ? results.length : count + pageSize)
  }

  // Po zwinięciu lista się skraca: przycisk (z fokusem) zostaje w widoku.
  function showLess(event) {
    const button = event.currentTarget
    setCount(pageSize)
    requestAnimationFrame(() => button.scrollIntoView({ block: 'center', behavior: 'instant' }))
  }

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <Tabs value={active} onValueChange={changeFilter} className="w-full items-center gap-8">
        <TabsList aria-label={label} className="max-lg:hidden">
          {filters.map((filter) => (
            <TabsTrigger key={filter.label} value={filter.label}>
              {filter.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <Select
          variant="pill"
          aria-label={label}
          options={filters.map((filter) => filter.label)}
          value={active}
          onChange={(event) => changeFilter(event.target.value)}
          className="lg:hidden"
        />
        {filters.map((filter) => (
          <TabsContent key={filter.label} value={filter.label} className="w-full">
            {filter.label === active && (
              <ul
                ref={listRef}
                className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-4 md:gap-8"
              >
                {visible.map((item) => (
                  <li
                    key={getKey(item)}
                    tabIndex={-1}
                    className="flex scroll-mt-24 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring"
                  >
                    {renderItem(item)}
                  </li>
                ))}
              </ul>
            )}
          </TabsContent>
        ))}
      </Tabs>

      <p role="status" className="sr-only">
        {`Wyświetlono ${visible.length} z ${results.length}`}
      </p>
      {(next > 0 || canCollapse) && (
        <Button variant="outline" onClick={canCollapse ? showLess : showMore} className="max-sm:w-full">
          {canCollapse ? lessLabel : moreLabel(next)}
        </Button>
      )}
    </div>
  )
}
