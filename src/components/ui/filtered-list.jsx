import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Select } from '@/components/ui/select.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'

/**
 * Figma: List / Courses (5299:118675): filters, a card grid (min. 320 px) and a button that reveals the next
 * batch. From `lg` the filters are tabs (Tabs type=desktop), below that a select (Tabs type=mobile, i.e. Select
 * variant="pill"). The list knows nothing about the card's structure, so it serves different cards.
 * - `label` is the name of the filters for screen readers;
 * - `filters` is [{ label, pick }]: `pick(items)` returns the filter's items in display order, and without `pick`
 *   the filter shows everything;
 * - `items`, `getKey(item)` and `renderItem(item)`: the data and the card;
 * - `moreLabel(n)` is the button label, where n is the number of items the click will add;
 * - with `lessLabel` the button reveals all items at once, and then (with this label) collapses back to the first
 *   batch.
 * Changing the filter returns to the first batch. After "Pokaż kolejne" focus moves to the first new card (WCAG
 * 2.4.3 A), and `role="status"` announces the number of visible items (WCAG 4.1.3 AA).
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

  // Collapsing shortens the list: the button (which has focus) stays in view.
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
