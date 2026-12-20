import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { slugify } from '@/lib/slugify.js'

/**
 * Spis treści po prawej stronie artykułu (układ jak w bloku Legal z shadcn: przypięta lista kotwic z linią po lewej,
 * aktywna sekcja wyróżniona). Widoczny od `lg`; niżej artykuł czyta się od góry do dołu bez spisu.
 * Aktywną sekcję wskazuje IntersectionObserver (pierwsza widoczna w górnych 30% okna), a link dostaje
 * aria-current="location". Kotwice to slugify(tytuł), te same id nadaje ArticleContent.
 */
export default function ArticleToc({ sections }) {
  const ids = sections.map(({ title }) => slugify(title))
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '0px 0px -70% 0px' },
    )
    ids.forEach((id) => {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [sections])

  return (
    <nav aria-labelledby="article-toc-title" className="sticky top-28 hidden self-start lg:block">
      <p id="article-toc-title" className="mb-3 text-body-sm font-semibold">
        Spis treści
      </p>
      <ul className="flex flex-col border-l border-border">
        {sections.map(({ title }, index) => {
          const active = ids[index] === activeId
          return (
            <li key={title}>
              <a
                href={`#${ids[index]}`}
                aria-current={active ? 'location' : undefined}
                className={cn(
                  '-ml-px block rounded-sm border-l-2 py-1.5 pl-4 text-body-sm outline-none transition-colors hover:text-link-hover focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring',
                  active ? 'border-foreground font-medium text-foreground' : 'border-transparent text-muted-foreground',
                )}
              >
                {title}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
