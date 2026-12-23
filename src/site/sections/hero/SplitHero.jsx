import { HERO_SIZES } from '@/lib/avif.js'
import { cn } from '@/lib/utils'

/**
 * Figma: Section / Hero (two-column layout): heading and lead on the left, image on the right. Mobile (Figma
 * 7051:21765): badges stacked, h1 36/44, 4:3 image below the content. Shared by the heroes of the annual course
 * (CourseHero), the short course (ShortCourseHero) and the Kadra page. Breadcrumbs are a separate PageBreadcrumb
 * section (its spacing replaces the top padding), so the section has no pt.
 *
 * `contentClassName` adds classes to the text column (e.g. a shared minimum height of course heroes).
 * `className` overrides the section spacing (Kadra: the list header starts below the hero, so the bottom is 48
 * px).
 * `badges` sit above the heading, and `children` below the lead (price, buttons); without them no empty lines
 * remain. `image` is { src, width, height, avif }; `avif` is an optional ready `srcSet` of AVIF variants, and
 * `src` is then the fallback. The image is decorative (empty alt).
 */
export default function SplitHero({ id, title, lead, image, badges, children, className, contentClassName }) {
  return (
    <section aria-labelledby={id} className={cn('section-gutter flex flex-col items-center pb-8 sm:pb-12 lg:pb-24', className)}>
      <div className="section-container grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
        {/* Figma: the column is 468 px high; min-h instead of a fixed height, so the content is not clipped. */}
        <div className={cn('flex flex-col items-start justify-center gap-8 sm:gap-6 max-sm:py-0 py-8 lg:min-h-117 lg:pr-8', contentClassName)}>
          <div className="flex w-full flex-col gap-6 lg:pr-20">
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

        <div className="relative aspect-4/3 self-center overflow-hidden lg:aspect-auto lg:min-h-117 lg:self-stretch rounded-3xl shadow-md">
          <picture className="contents">
            {image.avif && <source type="image/avif" srcSet={image.avif} sizes={HERO_SIZES} />}
            <img
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
