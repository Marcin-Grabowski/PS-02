import { PHONES } from '@/lib/contact.js'

// Słownik napisów przycisków i linków wzywających do działania. Jedno działanie ma jeden napis na całym serwisie;
// strony i sekcje importują go stąd, zamiast wpisywać tekst. Zasada: „Zapisz się” (po zapisie na kurs) lub „Zapytaj”
// (pytanie), a „Zobacz” prowadzi do podglądu bez zobowiązań. Napisy nagłówka według strony są w header-cta.js.
export const CTA_LABELS = {
  // Zapis i pytania
  enroll: 'Zapisz się na kurs',
  askCourse: 'Zapytaj o kurs',
  askTerm: 'Zapytaj o termin',
  askOffice: 'Zapytaj sekretariat',
  askFunding: 'Zapytaj o dofinansowanie',
  askOfficeOffer: 'Poproś o ofertę dla urzędu',
  quote: 'Zamów wycenę',
  call: `Zadzwoń: ${PHONES[0].label}`,

  // Przejścia do innych podstron i sekcji
  viewCourse: 'Zobacz kurs',
  viewAnnual: 'Zobacz kursy roczne',
  viewShort: 'Zobacz kursy krótkie',
  viewCompanies: 'Zobacz ofertę dla firm',
  viewTeaching: 'Zobacz, jak uczymy',
  viewGraduateWork: 'Zobacz prace absolwentów',
  chooseCourse: 'Wybierz kierunek',

  // Lista z przyciskiem „więcej”: `count` to liczba pozycji, które dojdą po kliknięciu.
  showMore: (count) => (count ? `Pokaż więcej (${count})` : 'Pokaż więcej'),

  // Przyciski wysyłania formularzy (contact-form-config.jsx)
  sendQuestion: 'Wyślij pytanie',
  sendEnrollment: 'Wyślij zgłoszenie',
  sendQuote: 'Wyślij zapytanie o wycenę',
}
