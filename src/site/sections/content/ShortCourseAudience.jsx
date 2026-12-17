import cubeIcon from '@/assets/icons/deployed-code.svg'
import rocketLaunchIcon from '@/assets/icons/rocket-launch.svg'
import searchIcon from '@/assets/icons/search.svg'
import workIcon from '@/assets/icons/work.svg'
import CourseAudience from '@/site/sections/content/CourseAudience.jsx'
import { SHORT_COURSE_PATH } from '@/site/routes.js'
import { SHORT_COURSES } from '@/site/short-courses.js'

// Figma: Section / Audience. Nagłówek w makiecie używa krótszej nazwy („kurs Blender 3D”), stąd osobny `title`.
const AUDIENCE = {
  title: 'Blender 3D',
  lead: 'Dla osób zaczynających pracę w 3D. Poznasz obsługę Blendera i przećwiczysz cały proces na prostym obiekcie.',
  items: [
    {
      icon: rocketLaunchIcon,
      title: 'Blender po raz pierwszy',
      description: 'Poznasz interfejs, tryby pracy i narzędzia potrzebne do zbudowania pierwszego modelu.',
    },
    {
      icon: cubeIcon,
      title: 'Chcesz tworzyć wizualizacje',
      description: 'Sprawdzisz, jak model, tekstury i światło składają się na gotowy obraz.',
    },
    {
      icon: workIcon,
      title: 'Rozwijasz umiejętności graficzne',
      description: 'Uzupełnisz swój warsztat o podstawy modelowania i przygotowania scen 3D.',
    },
    {
      icon: searchIcon,
      title: 'Sprawdzasz nowy kierunek nauki',
      description: 'Wykonasz pierwsze ćwiczenia i poznasz kolejne etapy pracy w Blenderze.',
    },
  ],
}

// Kolor ikon to dział kursu, ten sam co na karcie na liście kursów.
const { category } = SHORT_COURSES.find((course) => course.href === SHORT_COURSE_PATH)

/** Sekcja „Dla kogo” kursu krótkiego: CourseAudience z treścią z Figmy. */
export default function ShortCourseAudience() {
  return <CourseAudience category={category} {...AUDIENCE} />
}
