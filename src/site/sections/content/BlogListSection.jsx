import { useId } from 'react'
import { CardArticle } from '@/components/ui/card/card-article.jsx'
import { FilteredList } from '@/components/ui/filtered-list.jsx'
import { ARTICLE_PENDING_PATH } from '@/site/routes.js'
import { BLOG_POSTS, formatPostDate } from '@/site/blog-posts.js'
import { CATEGORY_FILTERS, SHORT_COURSE_CATEGORIES } from '@/site/short-courses.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

const FILTERS = [{ label: 'Wszystkie' }, ...CATEGORY_FILTERS]

// First the entries that have a page (real articles), then the placeholders; newest first within each group. Sorted
// once, outside render.
const POSTS = [...BLOG_POSTS].sort((a, b) => Boolean(b.href) - Boolean(a.href) || b.date.localeCompare(a.date))

function renderPost({ title, excerpt, category, date, readMinutes, image, href }) {
  return (
    <CardArticle
      image={image}
      category={category}
      categoryLabel={SHORT_COURSE_CATEGORIES[category]}
      date={formatPostDate(date)}
      dateTime={date}
      readTime={`${readMinutes} min czytania`}
      title={title}
      excerpt={excerpt}
      href={href ?? ARTICLE_PENDING_PATH}
      linkLabel={href ? undefined : 'Artykuł w przygotowaniu'}
      className="w-full"
    />
  )
}

/**
 * Blog article list: department filters and cards in batches of 6 (FilteredList, the same pattern as the short
 * course list). The h2 heading is for screen readers only, because the hero already has the h1 (cards have h3).
 * `id` allows linking to the list. Data: site/blog-posts.js (articles with pages are at the top of the list,
 * placeholders after them).
 */
export default function BlogListSection() {
  const titleId = useId()

  return (
    <section
      id="article-list"
      aria-labelledby={titleId}
      className="section-gutter flex flex-col items-center bg-page py-8 lg:pb-24"
    >
      <h2 id={titleId} className="sr-only">
        Lista artykułów
      </h2>
      <div className="section-container">
        <FilteredList
          label="Filtruj artykuły"
          filters={FILTERS}
          items={POSTS}
          getKey={(post) => post.title}
          renderItem={renderPost}
          moreLabel={CTA_LABELS.showMore}
        />
      </div>
    </section>
  )
}
