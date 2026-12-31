import galleryPlaceholder1 from '@/assets/about/gallery-placeholder-1.png'
import galleryPlaceholder2 from '@/assets/about/gallery-placeholder-2.png'
import galleryPlaceholder3 from '@/assets/about/gallery-placeholder-3.png'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { CardGallery } from '@/components/ui/card/card-gallery.jsx'
import { linkProps } from '@/lib/link-props.js'
import { cn } from '@/lib/utils'
import { GRADUATE_WORK_PATH } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// NOTE: placeholder content from Figma. These are stock graphics and initials invented for the mockup, not real
// graduate work. Before publishing replace every entry with real work: image, `alt` description (what is in the
// image), author and course.
const WORKS = [
  {
    image: galleryPlaceholder1,
    alt: 'Wizualizacja 3D: koszyk zakupowy, torby i wykresy na ciemnym podeście.',
    author: 'Natalia S.',
    course: 'Grafika 3D',
  },
  {
    image: galleryPlaceholder2,
    alt: 'Ilustracja 3D: okno przeglądarki ze schematem sieci na pomarańczowym tle.',
    author: 'Kamil D.',
    course: 'Graphic Designer',
  },
  {
    image: galleryPlaceholder3,
    alt: 'Abstrakcyjna grafika: różowe i niebieskie fale.',
    author: 'Zuzanna L.',
    course: 'Web Designer UI/UX',
  },
]

/**
 * Figma: Section / Gallery (Section / Cards: cards=gallery, 3 columns): badge, heading, lead, three Card / Gallery
 * cards (CardGallery in code) and a secondary button below; the same structure as Teachers. Padding from Figma: 48
 * px top and bottom. There is no mobile version in Figma, so from lg the cards are in three columns, stacked
 * below. The button leads to the Prace absolwentów page (Figma: Page / Galeria).
 */
export default function Gallery() {
  return (
    <section
      aria-labelledby="gallery-title"
      className="section-gutter flex flex-col items-center gap-8 py-12"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" color="neutral">
            Prace absolwentów
          </Badge>
          <h2 id="gallery-title" className="max-w-210.5 text-h2 max-sm:text-(length:--text-h2-mobile) max-sm:leading-(--text-h2-mobile--line-height) max-sm:tracking-(--text-h2-mobile--letter-spacing)">
            Zobacz prace absolwentów
          </h2>
          <p className="max-w-156 text-body-md">
            Zobacz projekty graficzne, wizualizacje i strony przygotowane podczas nauki. Galeria
            pomaga porównać obszary, zanim wybierzesz kurs.
          </p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-8 lg:grid-cols-3">
          {WORKS.map((work) => (
            <li key={work.author} className="flex">
              <CardGallery {...work} className="w-full" />
            </li>
          ))}
        </ul>
      </div>

      <a {...linkProps(GRADUATE_WORK_PATH)} className={cn(buttonVariants({ variant: 'outline' }))}>
        {CTA_LABELS.viewGraduateWork}
      </a>
    </section>
  )
}
