import websiteGalleryMonitor from '@/assets/short-courses/website-gallery-monitor.jpg'
import workspaceTabletDrawing from '@/assets/short-courses/workspace-tablet-drawing.png'
import blenderHero from '@/assets/short-course/hero-media.jpg'
import teamColorSwatches from '@/assets/images/people-team-color-swatches.png'
import teamWireframes from '@/assets/for-companies/team-wireframes-sticky-notes.jpg'
import studyMaterials from '@/assets/admissions/people-reviewing-study-materials.jpg'
import { BLOG_ARTICLES } from '@/site/blog-articles.js'
import { blogPostPath } from '@/site/routes.js'

// TYMCZASOWE wpisy do czasu podpięcia bloga (obecny blog działa na publishingschool.pl/blog, 414 wpisów).
// Tytuły, zajawki i zdjęcia są zastępcze; kształt wpisu to to, czego potrzebuje CardArticle, więc dane z bloga
// wystarczy zmapować do tej postaci.
// - `category`: dział jak przy kursach krótkich (SHORT_COURSE_CATEGORIES), z niego kolor plakietki;
// - `date`: RRRR-MM-DD, lista sortuje od najnowszego; `readMinutes`: czas czytania;
// - `href`: tylko wpis, który ma stronę; karta bez niego nie jest linkiem.
export const BLOG_POSTS = [
  {
    title: 'Jak zbudować pierwsze portfolio UX bez doświadczenia',
    excerpt: 'Rekruterzy najpierw oglądają portfolio. Pokazujemy, jakie case study wybrać i co w nim opisać.',
    category: 'web-i-ux',
    date: '2026-12-08',
    readMinutes: 7,
    image: teamWireframes,
  },
  {
    title: 'Blender od zera: pierwsza scena w trzech krokach',
    excerpt: 'Model, światło i render. Od czego zacząć, żeby po pierwszym wieczorze mieć scenę do pokazania.',
    category: 'grafika-3d',
    date: '2026-12-02',
    readMinutes: 6,
    image: blenderHero,
  },
  {
    title: 'Plik do drukarni bez poprawek: lista kontrolna DTP',
    excerpt: 'Spady, kolory CMYK, rozdzielczość i fonty. Sprawdź je, zanim wyślesz projekt do druku.',
    category: 'dtp-i-druk',
    date: '2026-11-25',
    readMinutes: 5,
    image: teamColorSwatches,
  },
  {
    title: 'Spójne materiały reklamowe: od brandbooka do posta',
    excerpt: 'Jak z jednego zestawu kolorów, fontów i siatki zrobić kampanię, która wygląda jak jedna całość.',
    category: 'grafika-i-marketing',
    date: '2026-11-18',
    readMinutes: 6,
    image: workspaceTabletDrawing,
  },
  {
    title: 'Figma czy Webflow: czym zacząć pierwszą stronę',
    excerpt: 'Jedno służy do projektowania, drugie do publikacji. Zobacz, jak się uzupełniają i kiedy sięgnąć po które.',
    category: 'web-i-ux',
    date: '2026-11-11',
    readMinutes: 5,
    image: websiteGalleryMonitor,
  },
  {
    title: 'Światło w grafice 3D: trzy ustawienia, które robią różnicę',
    excerpt: 'Źródło, kierunek i miękkość cienia. Proste zasady, które poprawią każdy render.',
    category: 'grafika-3d',
    date: '2026-11-04',
    readMinutes: 6,
    image: blenderHero,
  },
  {
    title: 'InDesign: style i siatka, które oszczędzają godziny pracy',
    excerpt: 'Jak złożyć katalog albo raport tak, żeby poprawka w jednym miejscu zmieniała cały dokument.',
    category: 'dtp-i-druk',
    date: '2026-10-28',
    readMinutes: 8,
    image: teamColorSwatches,
  },
  {
    title: 'Jak wybrać kurs grafiki, gdy zaczynasz od zera',
    excerpt: 'Cel, czas i budżet. Trzy pytania, które pomagają wybrać między kursem rocznym a krótkim.',
    category: 'grafika-i-marketing',
    date: '2026-10-21',
    readMinutes: 4,
    image: studyMaterials,
  },
  {
    title: 'Case study w portfolio: co pokazać, a co pominąć',
    excerpt: 'Problem, proces i efekt. Układ opisu projektu, który czyta się w dwie minuty.',
    category: 'web-i-ux',
    date: '2026-10-14',
    readMinutes: 6,
    image: teamWireframes,
  },
  // Prawdziwe artykuły (blog-articles.js): karta prowadzi na stronę wpisu.
  ...BLOG_ARTICLES.map(({ slug, title, description, category, date, readMinutes, image }) => ({
    title,
    excerpt: description,
    category,
    date,
    readMinutes,
    image,
    href: blogPostPath(slug),
  })),
]

// Data w zapisie „8 grudnia 2026” (dopełniacz miesiąca, jak po polsku w tekście ciągłym).
const dateFormat = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })
export const formatPostDate = (date) => dateFormat.format(new Date(date))
