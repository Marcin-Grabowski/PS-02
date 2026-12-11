import menuBookIcon from '@/assets/icons/menu-book.svg'
import { Badge } from '@/components/ui/badge.jsx'
import { CardCourse } from '@/components/ui/card/card-course.jsx'
import { SHORT_COURSE_PATH, SHORT_COURSES_PATH } from '@/site/routes.js'

/**
 * Figma: Section / Short courses (wariant Section / Cards z 2 kartami: Card / Course + karta
 * „Wszystkie kursy krótkie”). Termin i godziny są tymczasowe, dopóki nie ma danych kursów. Karta
 * Blendera prowadzi do jego podstrony; link karty „Wszystkie kursy krótkie” to jeszcze „#”.
 */
export default function ShortCourses() {
  return (
    <section
      id="kursy-krotkie"
      aria-labelledby="short-courses-title"
      className="section-gutter flex flex-col items-center bg-page pt-12 pb-12 lg:pt-24"
    >
      <div className="section-container flex flex-col items-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center text-foreground">
          <Badge variant="ghost" size="sm" color="important">
            Kursy krótkie
          </Badge>
          <h2 id="short-courses-title" className="max-w-210.5 text-h2">
            Jeden program albo temat, kilka dni nauki
          </h2>
          <p className="max-w-156 text-subtitle">
            Wybierz konkretne narzędzie lub temat: od Photoshopa i Canvy po Blender, UX i
            przygotowanie do druku.
          </p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-8 md:grid-cols-2">
          <li className="flex">
            <CardCourse
              category="grafika-3d"
              icon={menuBookIcon}
              badge={
                <Badge variant="default" size="sm" color="grafika-3d" className="font-normal">
                  Grafika 3D
                </Badge>
              }
              title="Blender 3D od podstaw"
              description="Od pierwszego uruchomienia programu do gotowego renderu własnej sceny 3D."
              date="15, 16 i 17 stycznia"
              duration="14 godz."
              location="Online na żywo"
              href={SHORT_COURSE_PATH}
              linkLabel="Zobacz szczegóły"
              className="w-full"
            />
          </li>
          <li className="flex">
            <CardCourse
              title="Wszystkie kursy krótkie"
              description="30 kursów w czterech działach: web design, grafika i marketing, DTP i druk, grafika 3D. Przy każdym sprawdzisz program, terminy i cenę."
              href={SHORT_COURSES_PATH}
              linkLabel="Sprawdź wszystkie kursy"
              className="w-full"
            />
          </li>
        </ul>
      </div>
    </section>
  )
}
