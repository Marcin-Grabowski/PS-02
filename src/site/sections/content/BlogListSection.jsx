import { useId } from 'react'
import { CardArticle } from '@/components/ui/card/card-article.jsx'
import { FilteredList } from '@/components/ui/filtered-list.jsx'
import { ARTICLE_PENDING_PATH } from '@/site/routes.js'
import { BLOG_POSTS, formatPostDate } from '@/site/blog-posts.js'
import { CATEGORY_FILTERS, SHORT_COURSE_CATEGORIES } from '@/site/short-courses.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

const FILTERS = [{ label: 'Wszystkie' }, ...CATEGORY_FILTERS]

// Najpierw wpisy, które mają stronę (prawdziwe artykuły), potem zastępcze; w obu grupach od najnowszego.
// Sortowanie raz, poza renderem.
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
 * Lista artykułów bloga: filtry po dziale i karty po 6 (FilteredList, ten sam wzorzec co lista kursów
 * krótkich). Nagłówek h2 widzi tylko czytnik ekranu, bo hero ma już h1 (karty mają h3). `id` pozwala
 * linkować do listy. Dane: site/blog-posts.js (artykuły ze stronami są na początku listy, wpisy zastępcze po nich).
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
