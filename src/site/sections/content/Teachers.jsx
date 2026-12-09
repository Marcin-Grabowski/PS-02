import teacherPlaceholder from '@/assets/o-szkole/teacher-placeholder.jpg'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { CardTeacher } from '@/components/ui/card/card-teacher.jsx'
import { linkProps } from '@/lib/link-props.js'
import { cn } from '@/lib/utils'

// UWAGA: treść zastępcza z Figmy. To fikcyjne osoby i jeden portret stockowy (opis komponentu w Figmie:
// „Fikcyjne nazwiska i portrety stockowe nie przedstawiają kadry szkoły”). Przed publikacją podmienić
// na prawdziwą kadrę: imię, rolę, przedmioty, kierunek (`category` + `tag`) i zdjęcie każdej osoby.
const TEACHERS = [
  {
    photo: teacherPlaceholder,
    name: 'Ewa Kowalczyk',
    role: 'Projektantka UX',
    subjects: 'Projektowanie UX i UI',
    category: 'web-i-ux',
    tag: 'Web design',
  },
  {
    photo: teacherPlaceholder,
    name: 'Anna Zielińska',
    role: 'Projektantka grafiki 3D',
    subjects: 'Modelowanie w Blenderze',
    category: 'grafika-3d',
    tag: 'Grafika 3D',
  },
  {
    photo: teacherPlaceholder,
    name: 'Tomasz Kaczmarek',
    role: 'Projektant graficzny',
    subjects: 'Illustrator, Photoshop i Canva',
    category: 'grafika-i-marketing',
    tag: 'Grafika i marketing',
  },
]

/**
 * Figma: Section / Teachers (Section / Cards: cards=teacher, 3 kolumny): plakietka, nagłówek, lead,
 * trzy karty Card / Teacher (w kodzie CardTeacher) i przycisk secondary pod spodem. Padding z Figmy:
 * 48 px góra i dół. Wersji mobile w Figmie nie ma, więc karty od lg stoją w trzech kolumnach, a niżej
 * jedna pod drugą. Przycisk jest wyłączony (bez `href`): strona Kadra (Figma: Page / Kadra) nie jest
 * jeszcze zbudowana, tak samo jak link „Kadra” w stopce.
 */
export default function Teachers() {
  return (
    <section
      aria-labelledby="teachers-title"
      className="section-gutter flex flex-col items-center gap-8 py-12"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" size="sm" color="important" className="font-normal">
            Kadra
          </Badge>
          <h2 id="teachers-title" className="max-w-210.5 text-h2">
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

      <a {...linkProps()} className={cn(buttonVariants({ variant: 'outline' }))}>
        Poznaj całą kadrę
      </a>
    </section>
  )
}
