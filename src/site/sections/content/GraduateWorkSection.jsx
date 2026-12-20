import { useId, useState } from 'react'
import { CardGallery } from '@/components/ui/card/card-gallery.jsx'
import { FilteredList } from '@/components/ui/filtered-list.jsx'
import { GalleryLightbox } from '@/components/ui/gallery-lightbox.jsx'
import { GRADUATE_WORKS } from '@/site/graduate-works.js'
import { CATEGORY_FILTERS, SHORT_COURSE_CATEGORIES } from '@/site/short-courses.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

const FILTERS = [{ label: 'Wszystkie' }, ...CATEGORY_FILTERS]

const WORKS = GRADUATE_WORKS.map((work) => ({ ...work, course: SHORT_COURSE_CATEGORIES[work.category] }))

/**
 * Figma: Section / List / Gallery (8433:56046): filtry po obszarze, po 6 kart, „Pokaż więcej” odsłania
 * wszystkie, „Pokaż mniej” zwija. Kliknięcie karty otwiera podgląd (GalleryLightbox); jak w prototypie
 * przewija on wszystkie prace, niezależnie od wybranego filtra.
 * h2 widzi tylko czytnik ekranu (WCAG 1.3.1 A). `id` pozwala linkować do sekcji.
 */
export default function GraduateWorkSection() {
  const titleId = useId()
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section
      id="graduate-work-list"
      aria-labelledby={titleId}
      className="section-gutter flex flex-col items-center bg-page py-12"
    >
      <h2 id={titleId} className="sr-only">
        Galeria prac absolwentów
      </h2>
      <div className="section-container">
        <FilteredList
          label="Filtruj prace"
          filters={FILTERS}
          items={WORKS}
          getKey={(work) => work.title}
          renderItem={(work) => (
            <CardGallery
              image={work.image}
              alt={work.alt}
              author={work.author}
              course={work.course}
              courseFirst
              onOpen={() => setOpenIndex(WORKS.indexOf(work))}
              className="w-full"
            />
          )}
          moreLabel={CTA_LABELS.showMore}
          lessLabel="Pokaż mniej"
        />
      </div>
      <GalleryLightbox items={WORKS} index={openIndex} onIndexChange={setOpenIndex} />
    </section>
  )
}
