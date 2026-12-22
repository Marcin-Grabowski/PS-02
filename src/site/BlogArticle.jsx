import { useMemo } from 'react'
import { SITE_URL } from '@/lib/site-meta.js'
import { usePageMeta } from '@/hooks/usePageMeta.js'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import ArticleContent from '@/site/sections/content/ArticleContent.jsx'
import ArticleHeader from '@/site/sections/content/ArticleHeader.jsx'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import NotFound from '@/site/NotFound.jsx'
import { PAGE_META } from '@/site/page-meta.js'
import { findBlogArticle } from '@/site/blog-articles.js'
import { getLongCourse } from '@/site/long-courses.js'
import { BLOG_PATH, blogPostPath, longCoursePath } from '@/site/routes.js'
import { getLongCourseContent } from '@/site/long-course-content.js'

/**
 * Szablon artykułu bloga, jeden dla wszystkich wpisów (dane: site/blog-articles.js): okruszki, nagłówek
 * (ArticleHeader), treść w układzie bloku „Blog content” Creative Tim (ArticleContent: obraz, wstęp, tekst, tagi
 * i udostępnianie) i zakończenie w układzie sekcji „O szkole” (MediaSplit) z linkiem do powiązanego kursu rocznego. Tytuł karty (WCAG 2.4.2 A) i metadane SEO ustawiają usePageTitle i usePageMeta.
 * TYMCZASOWE: zdjęcie przy zakończeniu to ciemne pole zastępcze (jak okładka) do czasu zdjęć z banku.
 */
function ArticleView({ article }) {
  const { slug, title, description, category, author, date, readMinutes, intro, sections, tags, image, imageAlt, course, cta } = article
  const relatedCourse = getLongCourse(course)

  const meta = PAGE_META[blogPostPath(slug)]
  const metaTitle = meta?.title ?? title
  usePageTitle(metaTitle)
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      datePublished: date,
      author: { '@type': 'Person', name: author },
      publisher: { '@type': 'Organization', name: 'Publishing School' },
      mainEntityOfPage: `${SITE_URL}${blogPostPath(slug)}`,
    }),
    [slug, title, description, date, author],
  )
  usePageMeta({ title: metaTitle, description: meta?.description ?? description, type: 'article', jsonLd })

  return (
    <>
      <PageBreadcrumb
        visible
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
      />
      <ArticleContent image={image} imageAlt={imageAlt} intro={intro} sections={sections} tags={tags} />
      <MediaSplit
        id="article-course"
        mediaSide="right"
        image={getLongCourseContent(course).images?.career}
        title={cta?.title ?? `Kurs ${relatedCourse.title}`}
        description={cta ? `Poznaj nasz kurs ${relatedCourse.title} i ${cta.text}` : relatedCourse.lead}
        cta={{ label: `Zobacz kurs ${relatedCourse.title}`, href: longCoursePath(course) }}
        ctaClassName="max-sm:self-stretch"
        className="pb-12 lg:pb-24"
      />
    </>
  )
}

/** Artykuł bloga dla adresu `pathname`; nieznany slug to 404. */
export default function BlogArticle({ pathname }) {
  const article = findBlogArticle(pathname)
  return article ? <ArticleView article={article} /> : <NotFound />
}
