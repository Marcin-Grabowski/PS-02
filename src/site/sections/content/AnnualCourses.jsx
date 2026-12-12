import { useId } from 'react'
import { Badge } from '@/components/ui/badge.jsx'
import { CardCourse } from '@/components/ui/card/card-course.jsx'
import { ENROLLMENT_SEASON } from '@/site/enrollment.js'
import { LONG_COURSE_PAGES } from '@/site/long-courses.js'
import { longCoursePath } from '@/site/routes.js'

// Treść z Figmy (Section / Annual courses na stronie O szkole). Opisy kart są te same co w LongCourses na
// stronie głównej, z jednym wyjątkiem: Grafika 3D ma dodatkowe zdanie „Kończysz z portfolio.”.
const DESCRIPTION_SUFFIX = { 'grafika-3d': ' Kończysz z portfolio.' }

/**
 * Figma: Section / Annual courses (Section / Cards: cards=course, columns=4): plakietka, nagłówek, lead
 * i cztery karty Card / Course (CardCourse) bez wierszy z terminem, czasem i formą, każda jako link do
 * programu kursu. Padding z Figmy: góra 96 px, dół 48 px (od lg). Wersji mobile w Figmie nie ma, więc
 * cztery kolumny są od `xl` (na 1024 px karty miałyby ok. 200 px, jak w FundingOptions), niżej dwie,
 * a na wąskim ekranie jedna. Nazwa sekcji dla czytnika to `useId`, więc nie ogranicza liczby instancji.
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
          <Badge variant="ghost" size="sm" color="important">
            Kursy roczne
          </Badge>
          <h2 id={titleId} className="max-w-210.5 text-h2">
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
