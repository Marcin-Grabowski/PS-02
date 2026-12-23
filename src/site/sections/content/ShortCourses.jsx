import menuBookIcon from '@/assets/icons/menu-book.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { CardCourse } from '@/components/ui/card/card-course.jsx'
import { SHORT_COURSES_PATH, shortCoursePath } from '@/site/routes.js'
import { getShortCourse } from '@/site/short-course-content.js'
import { NEAREST_SHORT_COURSE } from '@/site/short-course-pages.js'
import { SHORT_COURSE_CATEGORIES, SHORT_COURSES } from '@/site/short-courses.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

const NEAREST = getShortCourse(NEAREST_SHORT_COURSE.slug)
const { category: NEAREST_CATEGORY, icon: NEAREST_ICON } = SHORT_COURSES.find(({ slug }) => slug === NEAREST.slug)

/**
 * Figma: Section / Cards (9075:306667; the cards=course variant with 2 cards: Card / Course + the "Wszystkie kursy
 * krótkie" card with the "Katalog" badge). Date and hours are temporary until there is course data. The Blender
 * card leads to its page, and the catalog card to the short course list.
 * In the mockup the lead is body/md in the text color; the heading there has the text-4xl style (36/40), not h2
 * (40/48) like other sections, so it stays h2 pending confirmation with the designer.
 */
export default function ShortCourses() {
  return (
    <section
      id="short-courses"
      aria-labelledby="short-courses-title"
      className="section-gutter flex flex-col items-center bg-page pt-12 pb-12 lg:pt-24"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-start gap-4 text-left text-foreground sm:items-center sm:text-center">
          <Badge variant="ghost" color="neutral">
            Kursy krótkie
          </Badge>
          {/* Mobile (Figma 8084:11611): h2 30/36, description 18/28; from sm the DS tokens. */}
          <h2 id="short-courses-title" className="max-w-210.5 text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)">
            Jeden program albo temat, kilka dni nauki
          </h2>
          <p className="max-w-156 text-lg leading-7 sm:text-body-md">
            Nie musisz zapisywać się na cały rok. Wybierz program albo narzędzie i sprawdź najbliższy termin.
          </p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-4 sm:gap-8 md:grid-cols-2">
          <li className="flex">
            <CardCourse
              category={NEAREST_CATEGORY}
              icon={NEAREST_ICON}
              variant="stacked"
              badge={
                <Badge variant="default" size="sm" color={NEAREST_CATEGORY}>
                  {SHORT_COURSE_CATEGORIES[NEAREST_CATEGORY]}
                </Badge>
              }
              title={NEAREST.title}
              description={NEAREST.cardDescription}
              date={NEAREST.datesShort}
              duration={`${NEAREST.hours} godz.`}
              location="Online na żywo"
              href={shortCoursePath(NEAREST.slug)}
              linkLabel={CTA_LABELS.viewCourse}
              className="w-full"
            />
          </li>
          <li className="flex">
            <CardCourse
              icon={menuBookIcon}
              badge={
                <Badge variant="default" size="sm" color="neutral">
                  Katalog
                </Badge>
              }
              title="Wszystkie kursy krótkie"
              description="30 kursów w czterech działach: web design, grafika i marketing, DTP i druk, grafika 3D. Przy każdym sprawdzisz program, terminy i cenę."
              href={SHORT_COURSES_PATH}
              linkLabel="Zobacz katalog"
              className="w-full"
            />
          </li>
        </ul>
      </div>
    </section>
  )
}
