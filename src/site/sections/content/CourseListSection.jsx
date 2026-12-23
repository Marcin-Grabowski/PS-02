import { useId } from 'react'
import { Badge } from '@/components/ui/badge.jsx'
import { CardCourse } from '@/components/ui/card/card-course.jsx'
import { FilteredList } from '@/components/ui/filtered-list.jsx'
import { SHORT_COURSE_CATEGORIES, SHORT_COURSE_FILTERS, SHORT_COURSES } from '@/site/short-courses.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Date in the Figma format ("6.02.2027"): day without a leading zero, month with one.
function termLabel(date, dateText) {
  if (!date) return 'Termin do ustalenia'
  const [year, month, day] = date.split('-')
  return `Najbliższy termin: ${dateText ?? `${Number(day)}.${month}.${year}`}`
}

function renderCourse({ title, description, category, icon, date, dateText, hours, location, href, linkLabel }) {
  return (
    <CardCourse
      variant="stacked"
      category={category}
      icon={icon}
      badge={
        <Badge variant="default" size="sm" color={category}>
          {SHORT_COURSE_CATEGORIES[category]}
        </Badge>
      }
      title={title}
      description={description}
      date={termLabel(date, dateText)}
      duration={`${hours} godz. dydaktycznych`}
      location={location}
      href={href}
      linkLabel={linkLabel}
      className="w-full"
    />
  )
}

/**
 * Figma: Section / List / Courses (6501:125660; mockups 7605:200506 and 8527:1018): the short course list with
 * filters, 6 cards at a time. The heading is hidden in the mockup, so the h2 is for screen readers only (WCAG
 * 1.3.1 A; cards have h3). Course data: site/short-courses.js. `id` allows linking to the list.
 */
export default function CourseListSection() {
  const titleId = useId()

  return (
    <section
      id="course-list"
      aria-labelledby={titleId}
      className="section-gutter flex flex-col items-center bg-page py-8"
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
          moreLabel={CTA_LABELS.showMore}
        />
      </div>
    </section>
  )
}
