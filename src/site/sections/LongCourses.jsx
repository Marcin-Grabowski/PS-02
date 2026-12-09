import campaignIcon from '@/assets/icons/campaign.svg'
import deployedCodeIcon from '@/assets/icons/deployed-code.svg'
import printAddIcon from '@/assets/icons/print-add.svg'
import screenshotMonitorIcon from '@/assets/icons/screenshot-monitor.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { CardCourse } from '@/components/ui/card/card-course.jsx'
import { longCoursePath } from '@/site/long-courses.js'

const META = {
  duration: '200 godz. · 2 weekendy w miesiącu',
  location: 'Online na żywo lub Kraków',
}

const COURSES = [
  {
    category: 'grafika-3d',
    icon: deployedCodeIcon,
    title: 'Grafika 3D',
    description:
      'Wizualizacje i animacje do gier, filmu i architektury. Pracujesz w programach Blender, Maya, ZBrush, Unity i After Effects.',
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

/** Figma: Section / long_courses (nagłówek sekcji i siatka 2 × Card / Course, cards=course, columns=2). */
export default function LongCourses() {
  return (
    <section
      aria-labelledby="long-courses-title"
      className="section-gutter flex flex-col items-center bg-page py-12 lg:py-24"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" size="sm" color="important">
            Kursy roczne
          </Badge>
          <h2 id="long-courses-title" className="max-w-210.5 text-h2">
            Kursy roczne
          </h2>
          <p className="max-w-156 text-subtitle">
            Kursy roczne przygotowują do pracy w grafice 3D, DTP, web designie albo reklamie.
          </p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-8 md:grid-cols-2">
          {COURSES.map((course) => (
            <li key={course.title} className="flex">
              <CardCourse {...course} {...META} className="w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
