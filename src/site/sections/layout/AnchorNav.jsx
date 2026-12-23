import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

// The pinned header (80 px) and this bar (56 px) cover the top 136 px of the screen. The "current section" is the
// first on the list that reaches the band between the bottom edge of the bar and the middle of the screen.
const COVERED_TOP = 136

// Figma: Anchor Nav / Link. default, hover (semibold, link-hover color), active (link-hover color) and focus (2 px
// color/ring outline, inside the link, because the menu scrolls horizontally and clips what sticks out). A disabled
// state will come with the section that uses it. The link width comes from an invisible copy of the label in regular
// weight (`before`), and the visible label is centered over it, so bolding on hover does not move the neighboring
// links.
const LINK_CLASS = cn(
  'relative flex items-center rounded-sm px-3 py-4 text-body-md whitespace-nowrap transition-colors',
  'before:invisible before:content-[attr(data-label)]',
  'hover:text-link-hover hover:*:font-semibold aria-[current=location]:text-link-hover',
  'outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring',
)

/**
 * Figma: Section / Anchor nav (Anchor Nav: a 56 px full-width bar, page background, color/border/default bottom
 * line and shadow/sm, body/md/regular links, 24 px between labels, 16 px of bar above and below). The links sit in
 * the page container (max 1280 px, centered, with 20 / 40 / 80 px margins), and the first label starts at its left
 * edge. A link's click area is larger than the label (12 × 16 px around), to make it 56 px high.
 * `items` is a list of { id, label }: `id` is the id of the section on the page that the link scrolls to.
 * - The bar sticks below the fixed header (sticky top-20), so it must be a direct child of <main>. The 80 px "top
 *   spacing" in Figma is room for the header in the prototype; here top-20 handles it.
 * - From `lg` the bar lies on the top padding of the next section (-mb-14), as in Figma, where sections after it
 *   have padding/section/y-under-nav (160 px). So the next section must have at least 56 px on top.
 * - Links with no section of that id yet do nothing (the URL just gets #id).
 * - When the links do not fit the width, the menu scrolls horizontally.
 * - On mobile (below `sm`) the menu is hidden.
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
