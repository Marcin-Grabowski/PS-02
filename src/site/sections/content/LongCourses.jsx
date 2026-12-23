import { Badge } from '@/components/ui/badge.jsx'
import { CardCourse } from '@/components/ui/card/card-course.jsx'
import { cn } from '@/lib/utils'
import { LONG_COURSE_PAGES } from '@/site/long-courses.js'
import { longCoursePath } from '@/site/routes.js'

const META = {
  duration: '200 godz. · 2 weekendy w miesiącu',
  location: 'Online na żywo lub Kraków',
}

/**
 * Figma: Section / long_courses (section header and a grid of 2 × Card / Course, cards=course, columns=2); on the
 * Rekrutacja page it is the same grid as Section / Annual courses with different copy.
 * The default content and spacing (py-24 from `lg`) are the home page; a page passes its own through props:
 * `title`, `description`, `className` (e.g. `lg:py-12` reduces the padding) and `titleClassName`.
 * The id "long-courses" is the target of links to the annual course list; scroll-padding from index.css leaves
 * room below the pinned header.
 */
export default function LongCourses({
  title = 'Zmień zawód i zdobądź portfolio',
  description = '200 godzin praktyki na każdym kierunku: w soboty i niedziele, dwa razy w miesiącu, online na żywo albo w Krakowie. Uczysz się od podstaw do własnego portfolio.',
  className,
  titleClassName,
}) {
  return (
    <section
      id="long-courses"
      aria-labelledby="long-courses-title"
      className={cn('section-gutter flex flex-col items-center bg-page py-12 lg:py-24', className)}
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-start gap-4 text-left text-foreground sm:items-center sm:text-center">
          <Badge variant="ghost" color="neutral">
            Kursy roczne
          </Badge>
          {/* Mobile (Figma 8513:6417): h2 30/36, description 16/24; from sm the DS tokens. */}
          <h2
            id="long-courses-title"
            className={cn(
              'max-w-210.5 text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)',
              titleClassName,
            )}
          >
            {title}
          </h2>
          <p className="max-w-156 text-body-md sm:text-subtitle">{description}</p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-4 sm:gap-8 md:grid-cols-2">
          {LONG_COURSE_PAGES.map(({ slug, title, category, icon, cardDescription }) => (
            <li key={slug} className="flex">
              <CardCourse
                category={category}
                icon={icon}
                title={title}
                description={cardDescription}
                href={longCoursePath(slug)}
                {...META}
                className="w-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
