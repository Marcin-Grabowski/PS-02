import Faq from '@/site/sections/content/Faq.jsx'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Question 1 with its answer, the heading and lead are from Figma (the text from audit note R02 is already fixed: the
// answer is about online learning). The funding lead stays as in the mockup. The mockup leaves answers 2–4 empty, so
// they are assembled from copy the site already has (sign-up steps, "Dla kogo", price and funding); replace with copy
// from the copy deck. Amounts use non-breaking spaces (U+00A0). The content is shared by all four annual courses,
// except answer 3, which a course can replace (`beginnerAnswer`).
const FAQ = {
  title: 'Najczęstsze pytania o kurs roczny',
  description:
    'Sprawdź formę nauki, zapisy, poziom zajęć i koszt. Informacje o dofinansowaniu są ogólne. Nie są poradą prawną ani finansową.',
  items: [
    {
      question: 'Czy kurs roczny można ukończyć online?',
      answer:
        'Tak. Wybierasz formę nauki: online na żywo z grupą albo stacjonarnie w Krakowie. Cena jest ta sama.',
    },
    {
      question: 'Jak wyglądają zapisy na kurs roczny?',
      answer:
        'Wypełniasz formularz zgłoszeniowy, wysyłasz mailem 2 zdjęcia legitymacyjne i umawiasz krótką rozmowę wstępną. Umowę o naukę podpisujesz i opłatę startową wnosisz na pierwszych zajęciach.',
    },
    {
      question: 'Czy kurs roczny jest dla początkujących?',
      answer: 'Tak. Zaczynasz od zera: poznajesz podstawy projektowania oraz narzędzia do tworzenia stron.',
    },
    {
      question: 'Ile kosztuje kurs i czy mogę dostać dofinansowanie?',
      answer:
        'Kurs kosztuje 8 129 zł: płacisz jednorazowo albo w 11 ratach 0% po 739 zł miesięcznie. Osoby bezrobotne i pracujące mogą ubiegać się w WUP o zwrot kosztów nauki.',
    },
    {
      question: 'Pracuję. Czy pogodzę kurs z pracą?',
      answer: 'Zajęcia są w soboty i niedziele, dwa razy w miesiącu, online na żywo albo w Krakowie.',
    },
  ],
  cta: { label: CTA_LABELS.askOffice, href: '#enrollment-form' },
}

/**
 * FAQ section of the annual course page: the global Faq pattern (Figma: Section / Text + accordion) with the
 * course content. The id "faq" is the target of the sixth link in CourseAnchorNav; padding 48 px, so anchor-top
 * (112 px) puts the heading about 160 px below the top of the window (below the page header and menu bar).
 */
export default function CourseFaq({ beginnerAnswer }) {
  const items = beginnerAnswer
    ? FAQ.items.map((item, index) => (index === 2 ? { ...item, answer: beginnerAnswer } : item))
    : FAQ.items
  return <Faq id="faq" className="anchor-top-28" {...FAQ} items={items} />
}
