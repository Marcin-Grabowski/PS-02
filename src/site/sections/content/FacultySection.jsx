import { useId } from 'react'
import monitorIcon from '@/assets/icons/monitor.svg'
import schoolIcon from '@/assets/icons/school.svg'
import workIcon from '@/assets/icons/work.svg'
import teacherPlaceholder from '@/assets/about/teacher-placeholder.jpg'
import { CardTeacher } from '@/components/ui/card/card-teacher.jsx'
import { FilteredList } from '@/components/ui/filtered-list.jsx'
import { CATEGORY_FILTERS, SHORT_COURSE_CATEGORIES } from '@/site/short-courses.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// UWAGA: treść zastępcza. To fikcyjne osoby i jeden portret stockowy (opis Card/Default w Figmie:
// „Fikcyjne nazwiska i portrety stockowe nie przedstawiają kadry szkoły”). Przed publikacją podmienić
// na prawdziwą kadrę: imię, rolę, wiersze (`subjects`, `software`, `experience`), kierunek i zdjęcie.
// `category` to klucz kierunku z SHORT_COURSE_CATEGORIES (kolor i napis plakietki, filtr listy).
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

// Ikony dobrane do treści wierszy (Material Symbols, jak w Figmie): przedmioty, programy, doświadczenie.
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
 * Figma: Section / List / Teachers (6747:47760) na podstronie Kadra: lista prowadzących z filtrami po
 * kierunku, po 6 kart Card/Default (7433:59419, w kodzie CardTeacher z wierszami `items`). Układ jak
 * CourseListSection (FilteredList), ale z widocznym nagłówkiem i opisem (wyjątek od wzorca Hero + lista kart,
 * bo hero to prezentacja dyrektora). Padding sekcji 48 px góra i dół (`py-12`, jak w makiecie).
 * `id` pozwala linkować do sekcji.
 */
export default function FacultySection() {
  const titleId = useId()

  return (
    <section
      id="faculty-list"
      aria-labelledby={titleId}
      className="section-gutter flex flex-col items-center bg-page py-12"
    >
      {/* Figma: nagłówek i opis (842 / 624 px, wyśrodkowane), 48 px nad listą. Ta lista ma własny nagłówek,
          bo prezentacja dyrektora w hero to odrębny blok treści. */}
      <div className="section-container flex flex-col items-center gap-12">
        <div className="flex w-full max-w-210.5 flex-col items-center gap-4 text-center text-foreground">
          <h2 id={titleId} className="text-h2 text-balance">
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
