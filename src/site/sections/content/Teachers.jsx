import teacherPlaceholder from '@/assets/about/teacher-placeholder.jpg'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { CardTeacher } from '@/components/ui/card/card-teacher.jsx'
import { linkProps } from '@/lib/link-props.js'
import { cn } from '@/lib/utils'
import { FACULTY_PATH } from '@/site/routes.js'

// NOTE: placeholder content from Figma. These are fictional people and one stock portrait (component description in
// Figma: "Fikcyjne nazwiska i portrety stockowe nie przedstawiają kadry szkoły"). Before publishing replace with the
// real staff: each person's name, role, subjects, major (`tag`) and photo.
const TEACHERS = [
  {
    photo: teacherPlaceholder,
    name: 'Ewa Kowalczyk',
    role: 'Projektantka UX',
    subjects: 'Projektowanie UX i UI',
    tag: 'Web design',
  },
  {
    photo: teacherPlaceholder,
    name: 'Anna Zielińska',
    role: 'Projektantka grafiki 3D',
    subjects: 'Modelowanie w Blenderze',
    tag: 'Grafika 3D',
  },
  {
    photo: teacherPlaceholder,
    name: 'Tomasz Kaczmarek',
    role: 'Projektant graficzny',
    subjects: 'Illustrator, Photoshop i Canva',
    tag: 'Grafika i marketing',
  },
]

/**
 * Figma: Section / Teachers (Section / Cards: cards=teacher, 3 columns): badge, heading, lead, three Card /
 * Teacher cards (CardTeacher in code) and a secondary button below. Padding from Figma: 48 px top and bottom.
 * There is no mobile version in Figma, so from lg the cards are in three columns, stacked below. The button leads
 * to the Kadra page.
 */
export default function Teachers() {
  return (
    <section
      aria-labelledby="teachers-title"
      className="section-gutter flex flex-col items-center gap-8 py-12"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" color="neutral">
            Kadra
          </Badge>
          <h2 id="teachers-title" className="max-w-210.5 text-h2 max-sm:text-(length:--text-h2-mobile) max-sm:leading-(--text-h2-mobile--line-height) max-sm:tracking-(--text-h2-mobile--letter-spacing)">
            Poznaj osoby, od których będziesz się uczyć
          </h2>
          <p className="max-w-156 text-body-md">
            Zajęcia prowadzą graficy, projektanci, programiści i poligrafowie, którzy na co dzień
            pracują w zawodzie. Zobacz, czego uczą i w jakich programach.
          </p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-8 lg:grid-cols-3">
          {TEACHERS.map((teacher) => (
            <li key={teacher.name} className="flex">
              <CardTeacher {...teacher} className="w-full" />
            </li>
          ))}
        </ul>
      </div>

      <a {...linkProps(FACULTY_PATH)} className={cn(buttonVariants({ variant: 'outline' }))}>
        Poznaj całą kadrę
      </a>
    </section>
  )
}
