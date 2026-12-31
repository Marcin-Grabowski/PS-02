import { cn } from '@/lib/utils'
import HeroImage from '@/site/sections/hero/HeroImage.jsx'

/**
 * Figma: Section / Hero (two-column layout, modelled on the home hero): heading and lead on the left, image on the
 * right. Mobile (Figma 7051:21765): badges stacked, h1 36/44, 4:3 image below the content. Shared by every hero with
 * a picture: home, O szkole, Dla firm, Kadra, annual and short courses. Breadcrumbs are a separate PageBreadcrumb
 * section (its spacing replaces the top padding), so the section has no pt.
 *
 * `className` overrides the section spacing (home has no breadcrumbs, so it sets the top padding; Kadra, O szkole
 * and Dla firm have their own bottom padding).
 * `badges` sit above the heading, and `children` below the lead (price, buttons); without them no empty lines
 * remain. `image` holds the HeroImage props: src, width, height and the optional avif, className and imgClassName.
 */
export default function SplitHero({ id, title, lead, image, badges, children, className }) {
  return (
    <section aria-labelledby={id} className={cn('section-gutter flex flex-col items-center pb-8 sm:pb-12 lg:pb-16', className)}>
      <div className="section-container grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start justify-center gap-8 lg:gap-6 lg:py-8 lg:pr-8">
          <div className="flex w-full flex-col gap-6 xl:pr-20">
            {badges && <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap">{badges}</div>}

            <div className="flex flex-col gap-4 text-foreground">
              {/* Mobile (Figma 7051:21765): h1 36/44, -0.8 px; from sm the DS h1 token. */}
              <h1
                id={id}
                className="text-(length:--text-h1-mobile) leading-(--text-h1-mobile--line-height) font-semibold tracking-(--text-h1-mobile--letter-spacing) wrap-break-word sm:text-h1 sm:leading-(--text-h1--line-height) sm:tracking-(--text-h1--letter-spacing)"
              >
                {title}
              </h1>
              <p className="text-body-md">{lead}</p>
            </div>
          </div>

          {children}
        </div>

        <HeroImage {...image} />
      </div>
    </section>
  )
}
