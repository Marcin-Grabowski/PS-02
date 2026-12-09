import { useId } from 'react'
import campaignIcon from '@/assets/icons/campaign.svg'
import deployedCodeIcon from '@/assets/icons/deployed-code.svg'
import printAddIcon from '@/assets/icons/print-add.svg'
import screenshotMonitorIcon from '@/assets/icons/screenshot-monitor.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { CardCourse } from '@/components/ui/card/card-course.jsx'
import { longCoursePath } from '@/site/long-courses.js'

// Treść z Figmy (Section / Annual courses na stronie O szkole). Opisy kursów różnią się od tych w LongCourses
// na stronie głównej (Grafika 3D ma dodatkowe zdanie „Kończysz z portfolio.”), więc nie są wspólne.
const COURSES = [
  {
    category: 'grafika-3d',
    icon: deployedCodeIcon,
    title: 'Grafika 3D',
    description:
      'Wizualizacje i animacje do gier, filmu i architektury. Pracujesz w programach Blender, Maya, ZBrush, Unity i After Effects. Kończysz z portfolio.',
    href: longCoursePath('grafika-3d'),
  },
  {
    category: 'dtp-i-druk',
    icon: printAddIcon,
    title: 'Grafika DTP',
    description:
      'Przygotowujesz publikacje do druku w InDesignie, Photoshopie i Illustratorze. Poznajesz techniki drukowania i składasz własny katalog.',
    href: longCoursePath('grafika-dtp'),
  },
  {
    category: 'web-i-ux',
    icon: screenshotMonitorIcon,
    title: 'Web Designer UI/UX',
    description:
      'Projektujesz interfejsy w Figmie, badasz potrzeby użytkowników i budujesz strony w WordPressie, Webflow oraz HTML i CSS.',
    href: longCoursePath('web-designer-ui-ux'),
  },
  {
    category: 'grafika-i-marketing',
    icon: campaignIcon,
    title: 'Graphic Designer',
    description:
      'Reklama do internetu i druku w Photoshopie, Illustratorze i InDesignie. Do tego copywriting z AI, film w After Effects i pakiet do social mediów.',
    href: longCoursePath('graphic-designer'),
  },
]

/**
 * Figma: Section / Annual courses (Section / Cards: cards=course, columns=4): plakietka, nagłówek, lead
 * i cztery karty Card / Course (CardCourse) bez wierszy z terminem, czasem i formą, każda jako link do
 * programu kursu. Padding z Figmy: góra 96 px, dół 48 px (od lg). Wersji mobile w Figmie nie ma, więc
 * cztery kolumny są od `xl` (na 1024 px karty miałyby ok. 200 px, jak w Dofinansowania), niżej dwie,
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
            Trwa nabór na kursy roczne 2026/2027: Grafika 3D, Web Designer UI/UX, Grafika DTP i Graphic
            Designer. Sprawdź program, wybierz formę nauki i wyślij zgłoszenie.
          </p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {COURSES.map((course) => (
            <li key={course.title} className="flex">
              <CardCourse {...course} className="w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
