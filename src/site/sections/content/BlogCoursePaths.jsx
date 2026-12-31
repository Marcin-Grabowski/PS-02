import { useId } from 'react'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { CardInfo } from '@/components/ui/card/card-info.jsx'
import { cn } from '@/lib/utils'
import PhoneButton from '@/site/sections/contact/PhoneButton.jsx'
import { FOR_COMPANIES_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'
import menuBookIcon from '@/assets/icons/menu-book.svg'
import rocketLaunchIcon from '@/assets/icons/rocket-launch.svg'
import schoolIcon from '@/assets/icons/school.svg'

// Copy written for a blog reader: someone reading about a portfolio or Blender usually already has a goal. The cards
// lead from the goal to a course (not from the offer to the customer). The descriptions repeat facts from the course
// pages and the course list.
const PATHS = [
  {
    icon: rocketLaunchIcon,
    title: 'Zaczynasz od zera',
    text: 'Kurs roczny: 200 godzin od podstaw do portfolio, w weekendy, online albo w Krakowie.',
    link: { label: 'Zobacz kursy roczne', href: '/#long-courses' },
  },
  {
    icon: menuBookIcon,
    title: 'Chcesz opanować jeden program',
    text: 'Kurs krótki: kilka dni nauki z praktykiem, jeden temat i certyfikat na koniec.',
    link: { label: 'Zobacz kursy krótkie', href: SHORT_COURSES_PATH },
  },
  {
    icon: schoolIcon,
    title: 'Szkolisz zespół',
    text: 'Program szkolenia ustalamy z Tobą, a termin dopasowujemy do pracy zespołu.',
    link: { label: 'Poznaj ofertę dla firm', href: FOR_COMPANIES_PATH },
  },
]

/**
 * Conversion section on the blog: "from article to course". Three paths by the reader's goal (CardInfo cards
 * linking to the relevant offer) and below them a phone number for the undecided. The last section of the page,
 * after the article list.
 */
export default function BlogCoursePaths() {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className="section-gutter flex flex-col items-center bg-page py-12 lg:py-16"
    >
      <div className="section-container flex flex-col items-center gap-12">
        <div className="flex w-full max-w-210.5 flex-col items-center gap-4 text-center">
          <Badge variant="ghost" color="neutral">
            Od czytania do praktyki
          </Badge>
          <h2 id={titleId} className="text-h2 max-sm:text-(length:--text-h2-mobile) max-sm:leading-(--text-h2-mobile--line-height) max-sm:tracking-(--text-h2-mobile--letter-spacing)">
            Zacznij od kursu, który pasuje do Twojego celu
          </h2>
          <p className="max-w-156 text-body-md text-muted-foreground">
            Artykuły pomagają zacząć. Na zajęciach pracujesz z praktykiem nad własnym projektem, od pierwszego spotkania.
          </p>
        </div>

        <ul className="grid w-full gap-6 md:grid-cols-3">
          {PATHS.map(({ icon, title, text, link }) => (
            <li key={title} className="flex">
              <CardInfo
                background="white"
                icon={icon}
                title={title}
                className="w-full"
                description={
                  <>
                    <span className="block">{text}</span>
                    <a href={link.href} className={cn(buttonVariants({ variant: 'link', size: 'link' }), 'mt-5 max-sm:-mb-2.5 max-sm:h-11')}>
                      {link.label}
                    </a>
                  </>
                }
              />
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-body-md">Nie wiesz, co wybrać? Zadzwoń, doradzimy.</p>
          <PhoneButton />
        </div>
      </div>
    </section>
  )
}
