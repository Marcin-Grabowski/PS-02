import { buttonVariants } from '@/components/ui/button.jsx'
import { usePageMeta } from '@/hooks/usePageMeta.js'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import { ARTICLE_PENDING_PATH, BLOG_PATH } from '@/site/routes.js'

function PendingPage({ section, listPath, pagePath, listAnchor, description, backLabel }) {
  const title = 'Strona w budowie'
  usePageTitle(`${title} – ${section}`)
  usePageMeta({ title: `${title} – ${section}`, description })

  return (
    <>
      <PageBreadcrumb items={[{ label: section, href: listPath }, { label: title, href: pagePath }]} />
      <section aria-labelledby="pending-title" className="section-gutter flex justify-center pb-16 lg:pb-24">
        <div className="section-container flex flex-col items-start gap-6 sm:items-center sm:text-center">
          <h1 id="pending-title" className="text-h1">{title}</h1>
          <p className="text-body-md text-muted-foreground">{description}</p>
          <a href={`${listPath}#${listAnchor}`} className={buttonVariants({ variant: 'outline' })}>
            {backLabel}
          </a>
        </div>
      </section>
    </>
  )
}

export function PendingArticle() {
  return (
    <PendingPage section="Blog" listPath={BLOG_PATH} pagePath={ARTICLE_PENDING_PATH}
      listAnchor="article-list" description="Przygotowujemy ten artykuł do publikacji."
      backLabel="Wróć do listy artykułów" />
  )
}
