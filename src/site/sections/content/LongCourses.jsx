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
 * Figma: Section / long_courses (nagłówek sekcji i siatka 2 × Card / Course, cards=course, columns=2);
 * na podstronie Rekrutacja to ta sama siatka jako Section / Annual courses z innym tekstem.
 * Domyślna treść i odstępy (py-24 od `lg`) to strona główna; podstrona podaje własne przez propsy:
 * `title`, `description`, `className` (np. `lg:py-12` zmniejsza padding) i `titleClassName`.
 * id „kursy-roczne” to cel linków do listy kursów rocznych; miejsce pod przypiętym nagłówkiem zostawia scroll-padding z index.css.
 */
export default function LongCourses({
  title = 'Kursy roczne',
  description = 'Kursy roczne przygotowują do pracy w grafice 3D, DTP, web designie albo reklamie.',
  className,
  titleClassName,
}) {
  return (
    <section
      id="kursy-roczne"
      aria-labelledby="long-courses-title"
      className={cn('section-gutter flex flex-col items-center bg-page py-12 lg:py-24', className)}
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" size="sm" color="important">
            Kursy roczne
          </Badge>
          <h2 id="long-courses-title" className={cn('max-w-210.5 text-h2', titleClassName)}>
            {title}
          </h2>
          <p className="max-w-156 text-subtitle">{description}</p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-8 md:grid-cols-2">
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
