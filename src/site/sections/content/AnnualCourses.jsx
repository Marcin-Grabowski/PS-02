import { useId } from 'react'
import { Badge } from '@/components/ui/badge.jsx'
import { CardCourse } from '@/components/ui/card/card-course.jsx'
import { ENROLLMENT_SEASON } from '@/site/enrollment.js'
import { LONG_COURSE_PAGES } from '@/site/long-courses.js'
import { longCoursePath } from '@/site/routes.js'

// Copy from Figma (Section / Annual courses on the O szkole page). Card descriptions are the same as in LongCourses on
// the home page, with one exception: 3D graphics has an extra sentence "Kończysz z portfolio.".
const DESCRIPTION_SUFFIX = { 'grafika-3d': ' Kończysz z portfolio.' }

/**
 * Figma: Section / Annual courses (Section / Cards: cards=course, columns=4): badge, heading, lead and four Card /
 * Course cards (CardCourse) without the date, duration and format rows, each a link to the course program. Padding
 * from Figma: 96 px top, 48 px bottom (from lg). There is no mobile version in Figma, so four columns start at
 * `xl` (at 1024 px the cards would be about 200 px, as in FundingOptions), two below, and one on a narrow screen.
 * The section's accessible name uses `useId`, so it does not limit the number of instances.
 */
export default function AnnualCourses() {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className="section-gutter flex flex-col items-center py-12 lg:pt-24"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" color="neutral">
            Kursy roczne
          </Badge>
          <h2 id={titleId} className="max-w-210.5 text-h2 max-sm:text-(length:--text-h2-mobile) max-sm:leading-(--text-h2-mobile--line-height) max-sm:tracking-(--text-h2-mobile--letter-spacing)">
            Programy kierunków rocznych
          </h2>
          <p className="max-w-156 text-body-md">
            Trwa nabór na kursy roczne {ENROLLMENT_SEASON}: Grafika 3D, Web Designer UI/UX, Grafika DTP i Graphic
            Designer. Sprawdź program, wybierz formę nauki i wyślij zgłoszenie.
          </p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {LONG_COURSE_PAGES.map(({ slug, title, category, icon, cardDescription }) => (
            <li key={slug} className="flex">
              <CardCourse
                category={category}
                icon={icon}
                title={title}
                description={cardDescription + (DESCRIPTION_SUFFIX[slug] ?? '')}
                href={longCoursePath(slug)}
                className="w-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
