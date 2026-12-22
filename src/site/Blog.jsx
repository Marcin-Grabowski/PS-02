import AppLogoGrid from '@/site/sections/hero/AppLogoGrid.jsx'
import CenteredHero from '@/site/sections/hero/CenteredHero.jsx'
import BlogCoursePaths from '@/site/sections/content/BlogCoursePaths.jsx'
import BlogListSection from '@/site/sections/content/BlogListSection.jsx'
import { useSeo } from '@/hooks/useSeo.js'
import { BLOG_PATH } from '@/site/routes.js'

// Okruszki: „Strona główna › Blog” (mapa strony); „Strona główna” dokłada PageBreadcrumb.
const BREADCRUMB = [{ label: 'Blog', href: BLOG_PATH }]

// Hero jak na liście kursów krótkich (CourseListHero): ten sam CenteredHero z kafelkami programów.
// Brak makiety Hero dla bloga (w Figmie jest tylko stary szkic listy), więc tytuł i lead są napisane tu.
const HERO = {
  id: 'blog-hero-title',
  title: 'Blog',
  lead: 'Praktyczne artykuły o grafice, web designie, druku i grafice 3D, pisane przez ludzi, którzy uczą w Publishing School.',
}

/**
 * Podstrona Blog (lista artykułów), od góry: okruszki i hero (jak na liście kursów, bez wysokości ekranu i oceny
 * Google), sekcja „od artykułu do kursu” (BlogCoursePaths) i, na samym dole, lista artykułów z filtrami
 * (BlogListSection). Tytuł karty (WCAG 2.4.2 A) ustawia useSeo (teksty w page-meta.js).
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
