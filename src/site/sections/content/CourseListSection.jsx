import { useId } from 'react'
import { Badge } from '@/components/ui/badge.jsx'
import { CardCourse } from '@/components/ui/card/card-course.jsx'
import { FilteredList } from '@/components/ui/filtered-list.jsx'
import { cn } from '@/lib/utils'
import { SHORT_COURSE_CATEGORIES, SHORT_COURSE_FILTERS, SHORT_COURSES } from '@/site/short-courses.js'

// Termin w zapisie z Figmy („6.02.2027”): dzień bez zera, miesiąc z zerem.
function termLabel(date, dateText) {
  if (!date) return 'Zapytaj o termin'
  const [year, month, day] = date.split('-')
  return `Najbliższy termin: ${dateText ?? `${Number(day)}.${month}.${year}`}`
}

function renderCourse({ title, description, category, icon, date, dateText, hours, location, href }) {
  return (
    <CardCourse
      variant="stacked"
      category={category}
      icon={icon}
      badge={
        <Badge variant="default" size="sm" color={category} className="font-normal">
          {SHORT_COURSE_CATEGORIES[category]}
        </Badge>
      }
      title={title}
      description={description}
      date={termLabel(date, dateText)}
      duration={`${hours} godz. dydaktycznych`}
      location={location}
      href={href}
      // Karta bez podstrony nie jest linkiem, więc po najechaniu nie zmienia cienia (jak w TrainingTopics).
      className={cn('w-full', !href && 'hover:shadow-sm')}
    />
  )
}

/**
 * Figma: Section / List / Courses (6501:125660; makiety 7605:200506 i 8527:1018): lista kursów krótkich
 * z filtrami, po 6 kart. Nagłówek jest w makiecie ukryty, więc h2 widzi tylko czytnik ekranu (WCAG 1.3.1 A;
 * karty mają h3). Dane kursów: site/short-courses.js. `id` pozwala linkować do listy.
 */
export default function CourseListSection() {
  const titleId = useId()

  return (
    <section
      id="lista-kursow"
      aria-labelledby={titleId}
      className="section-gutter flex flex-col items-center bg-page py-12"
    >
      <h2 id={titleId} className="sr-only">
        Lista kursów krótkich
      </h2>
      <div className="section-container">
        <FilteredList
          label="Filtruj kursy"
          filters={SHORT_COURSE_FILTERS}
          items={SHORT_COURSES}
          getKey={(course) => course.title}
          renderItem={renderCourse}
          moreLabel={(count) => `Pokaż kolejne kursy (${count})`}
        />
      </div>
    </section>
  )
}
