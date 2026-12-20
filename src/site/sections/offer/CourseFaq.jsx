import Faq from '@/site/sections/content/Faq.jsx'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Pytanie 1 z odpowiedzią, nagłówek i lead są z Figmy (tekst z uwagi audytu R02 jest już poprawiony:
// odpowiedź dotyczy nauki online). Lead o dofinansowaniu zostaje taki jak w makiecie. Odpowiedzi 2–4
// makieta zostawia puste, więc są złożone z tekstów, które strona już ma (kroki zapisu, „Dla kogo”,
// cena i dofinansowanie); zastąpić treścią z copy-decku. Kwoty mają niełamliwe spacje (U+00A0).
// Treść jest wspólna dla wszystkich czterech kursów rocznych (jak reszta CoursePage).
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
 * Sekcja FAQ strony kursu rocznego: globalny wzór Faq (Figma: Section / Text + accordion) z treścią
 * kursu. id „faq” to cel szóstego linku w CourseAnchorNav; padding 48 px, więc anchor-top (112 px)
 * ustawia nagłówek ok. 160 px pod górą okna (pod nagłówkiem strony i paskiem menu).
 */
export default function CourseFaq({ beginnerAnswer }) {
  const items = beginnerAnswer
    ? FAQ.items.map((item, index) => (index === 2 ? { ...item, answer: beginnerAnswer } : item))
    : FAQ.items
  return <Faq id="faq" className="anchor-top-28" {...FAQ} items={items} />
}
