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

// UWAGA: treść zastępcza z Figmy. To grafiki stockowe i inicjały wymyślone na potrzeby makiety, nie
// prawdziwe prace absolwentów. Przed publikacją podmienić każdą pozycję na realną pracę: obraz,
// opis `alt` (co jest na obrazie), autora i kurs.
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
 * Figma: Section / Gallery (Section / Cards: cards=gallery, 3 kolumny): plakietka, nagłówek, lead,
 * trzy karty Card / Gallery (w kodzie CardGallery) i przycisk secondary pod spodem; ta sama budowa
 * co Teachers. Padding z Figmy: 48 px góra i dół. Wersji mobile w Figmie nie ma, więc karty od lg
 * stoją w trzech kolumnach, a niżej jedna pod drugą. Przycisk prowadzi na podstronę Prace absolwentów
 * (Figma: Page / Galeria).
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
          <h2 id="gallery-title" className="max-w-210.5 text-h2">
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
