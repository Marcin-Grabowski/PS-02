import AppLogoGrid from '@/site/sections/hero/AppLogoGrid.jsx'
import CenteredHero from '@/site/sections/hero/CenteredHero.jsx'
import BlogCoursePaths from '@/site/sections/content/BlogCoursePaths.jsx'
import BlogListSection from '@/site/sections/content/BlogListSection.jsx'
import { useSeo } from '@/hooks/useSeo.js'
import { BLOG_PATH } from '@/site/routes.js'

// Breadcrumbs: "Strona główna › Blog" (site map); PageBreadcrumb adds "Strona główna".
const BREADCRUMB = [{ label: 'Blog', href: BLOG_PATH }]

// Hero as on the short course list (CourseListHero): the same CenteredHero with program tiles. There is no Hero mockup
// for the blog (Figma only has an old list sketch), so the title and lead are written here.
const HERO = {
  id: 'blog-hero-title',
  title: 'Blog o grafice, druku i 3D',
  lead: 'Praktyczne artykuły o grafice, web designie, druku i grafice 3D, pisane przez ludzi, którzy uczą w Publishing School.',
  // As wide as the program tiles below (AppLogoGrid).
  leadClassName: 'max-w-210.5',
}

/**
 * The Blog page (article list), top to bottom: breadcrumbs and hero (as on the course list, without screen height
 * or Google rating), the article list with filters (BlogListSection) and, at the very bottom, the "from article to
 * course" section (BlogCoursePaths). The tab title (WCAG 2.4.2 A) is set by useSeo (copy in page-meta.js).
 */
export default function Blog() {
  useSeo(BLOG_PATH)

  return (
    <>
      <CenteredHero {...HERO} breadcrumb={BREADCRUMB} proof={<AppLogoGrid />} fitContent />
      <BlogListSection />
      <BlogCoursePaths />
    </>
  )
}
