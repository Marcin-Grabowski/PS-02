import { useMemo } from 'react'
import { usePageMeta } from '@/hooks/usePageMeta.js'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import ArticleBody from '@/site/sections/content/ArticleBody.jsx'
import ArticleHeader from '@/site/sections/content/ArticleHeader.jsx'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import { getLongCourse } from '@/site/long-courses.js'
import { BLOG_PATH, blogPostPath, longCoursePath } from '@/site/routes.js'
import placeholder from '@/assets/blog/placeholder-dark.svg'

/**
 * Szablon artykułu bloga, jeden dla wszystkich wpisów (dane: site/blog-articles.js): okruszki, nagłówek z wstępem
 * i okładką (ArticleHeader), tekst (ArticleBody) i zakończenie w układzie sekcji „O szkole” (MediaSplit) z linkiem
 * do powiązanego kursu rocznego. Tytuł karty (WCAG 2.4.2 A) i metadane SEO ustawiają usePageTitle i usePageMeta.
 * TYMCZASOWE: zdjęcie przy zakończeniu to ciemne pole zastępcze (jak okładka) do czasu zdjęć z banku.
 */
export default function BlogArticle({ article }) {
  const { slug, title, description, category, author, date, readMinutes, intro, sections, image, imageAlt, course, cta } = article
  const relatedCourse = getLongCourse(course)

  usePageTitle(title)
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      datePublished: date,
      author: { '@type': 'Person', name: author },
      publisher: { '@type': 'Organization', name: 'Publishing School' },
      mainEntityOfPage: `${window.location.origin}${blogPostPath(slug)}`,
    }),
    [slug, title, description, date, author],
  )
  usePageMeta({ title, description, type: 'article', jsonLd })

  return (
    <>
      <PageBreadcrumb
        items={[
          { label: 'Blog', href: BLOG_PATH },
          { label: title, href: blogPostPath(slug) },
        ]}
      />
      <ArticleHeader
        title={title}
        category={category}
        author={author}
        date={date}
        readMinutes={readMinutes}
        intro={intro}
        image={image}
        imageAlt={imageAlt}
      />
      <ArticleBody sections={sections} />
      <MediaSplit
        id="article-course"
        mediaSide="right"
        image={placeholder}
        title={cta.title}
        description={`Poznaj nasz kurs ${relatedCourse.title} i ${cta.text}`}
        cta={{ label: `Zobacz kurs ${relatedCourse.title}`, href: longCoursePath(course) }}
        ctaClassName="max-sm:self-stretch"
        className="pb-12 lg:pb-24"
      />
    </>
  )
}
