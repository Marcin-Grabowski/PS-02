import Faq from '@/site/sections/content/Faq.jsx'

// Figma: Section / Text + accordion (6961:34991). Pytanie 1 z odpowiedzią jest z makiety (tekst z uwagi audytu K03
// jest już poprawiony). Odpowiedzi 2–4 makieta zostawia puste, więc są złożone z tekstów, które strona już ma
// (Jitsi, program, cena); zastąpić treścią z copy-decku. Kwota ma niełamliwą spację (U+00A0).
const FAQ = {
  title: 'Przed pierwszymi zajęciami',
  description: 'Sprawdź, jak przygotować się do udziału w kursie.',
  cta: { label: 'Zadaj pytanie', href: '#enrollment-form' },
  items: [
    {
      question: 'Nigdy nie projektowałem(-am). Czy dam radę?',
      answer:
        'Tak. Kurs jest dla początkujących. Zaczynasz od interfejsu i poruszania się w widoku 3D, a scenę budujesz krok po kroku razem z prowadzącą.',
    },
    {
      question: 'Co trzeba przygotować do zajęć online?',
      answer:
        'Potrzebujesz komputera z Blenderem. Przed kursem dostajesz link do spotkania na Jitsi i pracujesz razem z prowadzącą na żywo. Nie musisz zakładać konta.',
    },
    {
      question: 'Ile trwa kurs i co oznacza godzina dydaktyczna?',
      answer:
        'Kurs to 14 godzin dydaktycznych w trzy dni: soboty 9 i 16.01.2027 oraz niedziela 10.01. Jedna godzina dydaktyczna trwa 45 minut.',
    },
    {
      question: 'Jak zapisać się na kurs Blender 3D?',
      answer:
        'Kliknij „Zapisz się na kurs” albo wypełnij formularz na tej stronie. Zgłoszenia i wpłaty przyjmujemy do 29.12.2026, a całą kwotę 880 zł wpłacasz przed rozpoczęciem kursu.',
    },
  ],
}

/** Sekcja FAQ kursu krótkiego: globalny wzór Faq z treścią kursu. id „faq” to cel linku w ShortCourseAnchorNav. */
export default function ShortCourseFaq() {
  return <Faq id="faq" className="anchor-top-28" {...FAQ} />
}
