import { useId } from 'react'
import monitorIcon from '@/assets/icons/monitor.svg'
import schoolIcon from '@/assets/icons/school.svg'
import workIcon from '@/assets/icons/work.svg'
import teacherPlaceholder from '@/assets/about/teacher-placeholder.jpg'
import { CardTeacher } from '@/components/ui/card/card-teacher.jsx'
import { FilteredList } from '@/components/ui/filtered-list.jsx'
import { CATEGORY_FILTERS, SHORT_COURSE_CATEGORIES } from '@/site/short-courses.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// NOTE: placeholder content. These are fictional people and one stock portrait (Card/Default description in Figma:
// "Fikcyjne nazwiska i portrety stockowe nie przedstawiają kadry szkoły"). Before publishing replace with the real
// staff: name, role, rows (`subjects`, `software`, `experience`), major and photo.
// `category` is the major key from SHORT_COURSE_CATEGORIES (badge color and label, list filter).
const TEACHERS = [
  { name: 'Ewa Kowalczyk', role: 'Projektantka UX', category: 'web-i-ux', subjects: 'Projektowanie UX i UI', software: 'Figma, Webflow', experience: '12 lat w zawodzie' },
  { name: 'Anna Zielińska', role: 'Projektantka grafiki 3D', category: 'grafika-3d', subjects: 'Modelowanie i wizualizacje', software: 'Blender, 3ds Max', experience: '9 lat w zawodzie' },
  { name: 'Tomasz Kaczmarek', role: 'Projektant graficzny', category: 'grafika-i-marketing', subjects: 'Grafika reklamowa', software: 'Illustrator, Photoshop, Canva', experience: '15 lat w zawodzie' },
  { name: 'Katarzyna Wójcik', role: 'Poligrafka', category: 'dtp-i-druk', subjects: 'Przygotowanie do druku', software: 'InDesign, Acrobat', experience: '20 lat w zawodzie' },
  { name: 'Piotr Lewandowski', role: 'Frontend developer', category: 'web-i-ux', subjects: 'HTML, CSS i WordPress', software: 'VS Code, WordPress', experience: '10 lat w zawodzie' },
  { name: 'Marta Dąbrowska', role: 'Animatorka 3D', category: 'grafika-3d', subjects: 'Animacja i rendering', software: 'Blender, Cinema 4D', experience: '7 lat w zawodzie' },
  { name: 'Paweł Mazur', role: 'Specjalista social media', category: 'grafika-i-marketing', subjects: 'Marketing internetowy', software: 'Meta Business Suite, Canva', experience: '8 lat w zawodzie' },
  { name: 'Joanna Szymańska', role: 'Redaktorka techniczna', category: 'dtp-i-druk', subjects: 'Skład i łamanie publikacji', software: 'InDesign, Word', experience: '18 lat w zawodzie' },
]

const FILTERS = [{ label: 'Wszyscy' }, ...CATEGORY_FILTERS]

// Icons chosen to match the row content (Material Symbols, as in Figma): subjects, software, experience.
function renderTeacher({ name, role, category, subjects, software, experience }) {
  return (
    <CardTeacher
      photo={teacherPlaceholder}
      name={name}
      role={role}
      items={[
        { icon: schoolIcon, label: subjects },
        { icon: monitorIcon, label: software },
        { icon: workIcon, label: experience },
      ]}
      category={category}
      tag={SHORT_COURSE_CATEGORIES[category]}
      className="w-full"
    />
  )
}

/**
 * Figma: Section / List / Teachers (6747:47760) on the Kadra page: the list of teachers filtered by major, 6
 * Card/Default cards at a time (7433:59419, in code CardTeacher with `items` rows). Laid out like
 * CourseListSection (FilteredList), but with a visible heading and description (an exception to the Hero + card
 * list pattern, because the hero introduces the director). Section padding 48 px top and bottom (`py-12`, as in
 * the mockup). `id` allows linking to the section.
 */
export default function FacultySection() {
  const titleId = useId()

  return (
    <section
      id="faculty-list"
      aria-labelledby={titleId}
      className="section-gutter flex flex-col items-center bg-page py-12"
    >
      {/* Figma: heading and description (842 / 624 px, centered), 48 px above the list. This list has its own
          heading, because the director's introduction in the hero is a separate block of content. */}
      <div className="section-container flex flex-col items-center gap-12">
        <div className="flex w-full max-w-210.5 flex-col items-center gap-4 text-center text-foreground">
          <h2 id={titleId} className="text-h2 text-balance max-sm:text-(length:--text-h2-mobile) max-sm:leading-(--text-h2-mobile--line-height) max-sm:tracking-(--text-h2-mobile--letter-spacing)">
            Nasi wykładowcy
          </h2>
          <p className="max-w-156 text-body-md">Poznaj osoby prowadzące zajęcia w wybranym obszarze.</p>
        </div>
        <FilteredList
          label="Filtruj prowadzących"
          filters={FILTERS}
          items={TEACHERS}
          getKey={(teacher) => teacher.name}
          renderItem={renderTeacher}
          moreLabel={CTA_LABELS.showMore}
        />
      </div>
    </section>
  )
}
