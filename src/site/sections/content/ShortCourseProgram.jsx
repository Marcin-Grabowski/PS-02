import CourseProgram from '@/site/sections/content/CourseProgram.jsx'

// Figma: Section / Text + accordion (6961:35151). Terminy i listy modułów 2 i 3 z programu na publishingschool.pl
// (odczyt 17.12.2026).
// Godziny mają zwykły półpauzowy łącznik (w Figmie jest jeszcze niewidoczny znak sklejający).
const MODULES = [
  {
    title: '1. Poznaj program i zbuduj model • 9:00–13:15',
    subtitle: 'Sobota 9.01',
    description:
      'Zaczynasz od interfejsu i poruszania się w przestrzeni 3D. Potem budujesz pierwsze modele z prostych brył i składasz z nich własną scenę. Na tej scenie pracujesz przez cały kurs.',
    listTitle: 'Na zajęciach',
    items: [
      'Ustawiasz układ okien i poruszasz się swobodnie w widoku 3D',
      'Poznajesz skróty, które przyspieszają codzienną pracę w Blenderze',
      'Edytujesz siatkę: wierzchołki, krawędzie i ściany',
      'Modelujesz low poly: wyciągasz, fazujesz i dzielisz siatkę',
      'Używasz modyfikatorów, np. odbicia lustrzanego (Mirror)',
      'Porządkujesz scenę w kolekcjach i zapisujesz plik na kolejne zajęcia',
    ],
  },
  {
    title: '2. Dodaj tekstury i światło • 9:00–12:00',
    subtitle: 'Niedziela 10.01',
    description: 'Nadajesz powierzchniom wygląd za pomocą materiałów i tekstur, a potem ustawiasz światło.',
    listTitle: 'Na zajęciach',
    items: [
      'Tworzysz własną teksturę i nakładasz gotową',
      'Poznajesz możliwości shaderów',
      'Teksturujesz obiekt low poly, np. wnętrze lub budynek',
      'Poznajesz rodzaje świateł, ich parametry i zastosowanie',
    ],
  },
  {
    title: '3. Ustaw kamerę i wykonaj render • 9:00–13:15',
    subtitle: 'Sobota 16.01',
    description: 'Wybierasz kadr i przygotowujesz render, czyli gotowy obraz sceny.',
    listTitle: 'Na zajęciach',
    items: [
      'Oświetlasz scenę z obiektem low poly',
      'Ustawiasz kamerę i jej parametry',
      'Przygotowujesz scenę i wybierasz silnik renderujący',
      'Renderujesz gotowy obraz do portfolio',
    ],
  },
]

/** Program kursu krótkiego: CourseProgram z treścią z Figmy. id „program” to cel linku w ShortCourseAnchorNav. */
export default function ShortCourseProgram() {
  return (
    <CourseProgram
      badge="Program"
      heading="Trzy dni pracy w Blenderze"
      lead="Najpierw zbudujesz obiekt. Następnie opracujesz jego wygląd i przygotujesz scenę do renderowania."
      modules={MODULES}
    />
  )
}
