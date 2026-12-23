import { PHONES } from '@/lib/contact.js'

// Dictionary of button and call-to-action link labels. One action has one label across the site; pages and sections
// import it from here instead of typing the text. Rule: "Zapisz się" (the click signs you up for a course) or
// "Zapytaj" (you ask a question), and "Zobacz" leads to a preview with no commitment. Header labels per page are in
// header-cta.js.
export const CTA_LABELS = {
  // Sign-up and questions
  enroll: 'Zapisz się na kurs',
  askCourse: 'Zapytaj o kurs',
  askTerm: 'Zapytaj o termin',
  askOffice: 'Zapytaj sekretariat',
  askFunding: 'Zapytaj o dofinansowanie',
  askOfficeOffer: 'Poproś o ofertę dla urzędu',
  quote: 'Zamów wycenę',
  call: `Zadzwoń: ${PHONES[0].label}`,

  // Links to other pages and sections
  viewCourse: 'Zobacz kurs',
  viewAnnual: 'Zobacz kursy roczne',
  viewShort: 'Zobacz kursy krótkie',
  viewCompanies: 'Zobacz ofertę dla firm',
  viewTeaching: 'Zobacz, jak uczymy',
  viewGraduateWork: 'Zobacz prace absolwentów',
  chooseCourse: 'Wybierz kierunek',

  // List with a "more" button: `count` is the number of items the click will add.
  showMore: (count) => (count ? `Pokaż więcej (${count})` : 'Pokaż więcej'),

  // Form submit buttons (contact-form-config.jsx)
  sendQuestion: 'Wyślij pytanie',
  sendEnrollment: 'Wyślij zgłoszenie',
  sendQuote: 'Wyślij zapytanie o wycenę',
}
