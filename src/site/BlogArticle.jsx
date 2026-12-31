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
import { findBlogArticle, getRelatedLinks } from '@/site/blog-articles.js'
import { getLongCourse } from '@/site/long-courses.js'
import { BLOG_PATH, blogPostPath, longCoursePath } from '@/site/routes.js'
import { getLongCourseContent } from '@/site/long-course-content.js'

/**
 * Blog article template, one for all posts (data: site/blog-articles.js): breadcrumbs, header (ArticleHeader),
 * body laid out like the Creative Tim "Blog content" block (ArticleContent: image, intro, text, tags and sharing)
 * and an ending laid out like the "O szkole" section (MediaSplit) with a link to the related annual course. The
 * tab title (WCAG 2.4.2 A) and SEO metadata are set by usePageTitle and usePageMeta.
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
      <ArticleContent
        path={blogPostPath(slug)}
        image={image}
        imageAlt={imageAlt}
        intro={intro}
        sections={sections}
        relatedLinks={getRelatedLinks(article)}
        tags={tags}
      />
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

/** Blog article for `pathname`; an unknown slug is a 404. */
export default function BlogArticle({ pathname }) {
  const article = findBlogArticle(pathname)
  return article ? <ArticleView article={article} /> : <NotFound />
}
