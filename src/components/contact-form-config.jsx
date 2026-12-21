// Co pyta formularz kontaktowy i kiedy odpowiedź jest poprawna (Figma: opis komponentu Contact form).
// Jak to wygląda i działa, jest w contact-form.jsx. Nowy typ formularza to nowy wpis w COPY (i ewentualnie
// nowe pole w FIELDS), bez warunków w JSX.
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { Select } from '@/components/ui/select.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { PHONES } from '@/lib/contact.js'
import { TRAINING_TOPICS } from '@/lib/training-topics.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

const PHONE = PHONES[0]
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^\+?[\d\s()-]+$/

/**
 * Pola formularza. `props` trafiają do pola (etykieta, podpowiedź, kontrolka i atrybuty), a `check`
 * (opcjonalne) dostaje wartość bez spacji na końcach, propsy pola i teksty typu, i zwraca komunikat
 * błędu albo null.
 */
const FIELDS = {
  name: {
    props: { label: 'Imię i nazwisko', placeholder: 'np. Anna Nowak', autoComplete: 'name', required: true },
    check: (value) => (value ? null : 'Wpisz imię i nazwisko.'),
  },
  company: {
    props: {
      label: 'Firma (opcjonalnie)',
      placeholder: 'np. Przykładowa sp. z o.o.',
      hint: 'Podaj nazwę firmy, jeśli pytasz o szkolenie zespołu lub potrzebujesz faktury na firmę.',
      autoComplete: 'organization',
    },
  },
  email: {
    props: { label: 'E-mail', type: 'email', placeholder: 'np. anna@przyklad.pl', autoComplete: 'email', required: true },
    check: (value) => (EMAIL_PATTERN.test(value) ? null : 'Wpisz adres e-mail w formacie nazwa@domena.pl.'),
  },
  // `label`, `hint` i `required` telefonu zależą od typu formularza.
  phone: {
    props: { type: 'tel', placeholder: 'np. 600 100 200', autoComplete: 'tel' },
    check: (value, { required }) => {
      const invalid = value && (!PHONE_PATTERN.test(value) || value.replace(/\D/g, '').length < 9)
      return invalid || (required && !value) ? 'Wpisz numer telefonu, np. 600 100 200.' : null
    },
  },
  // `label`, `placeholder` i `required` wiadomości też.
  message: {
    props: { control: Textarea },
    check: (value, { required }, copy) => (required && !value ? copy.messageMissing : null),
  },
  // Termin kursu krótkiego; listę terminów podaje strona (prop `terms` formularza).
  term: {
    props: { label: 'Termin', placeholder: 'Wybierz termin', control: Select, options: [], required: true },
    check: (value) => (value ? null : 'Wybierz termin kursu.'),
  },
  // Te same tematy co karty na /dla-firm, i „Inny”.
  topic: {
    props: {
      label: 'Temat szkolenia',
      placeholder: 'Wybierz temat',
      control: Select,
      options: [...TRAINING_TOPICS.map((topic) => topic.title), 'Inny'],
      required: true,
    },
    check: (value) => (value ? null : 'Wybierz temat szkolenia.'),
  },
  participants: {
    props: { label: 'Orientacyjna liczba osób (opcjonalnie)', placeholder: 'np. 8', inputMode: 'numeric' },
    check: (value) => (value && !/^[1-9]\d*$/.test(value) ? 'Wpisz liczbę, np. 8.' : null),
  },
}

// Tymczasowo: `submitForm` niczego nie wysyła (zob. src/lib/submit-form.js), więc komunikat nie obiecuje potwierdzenia.
// Po podłączeniu wysyłki wrócić do „Dziękujemy…” i opisać następny krok.
const BETA_NOTICE = 'To wersja testowa: zgłoszenie nie zostało wysłane i nie dostaniesz potwierdzenia e-mailem.'

/**
 * Treści i reguły zależne od typu formularza (Figma: Contact form, `type`). Na razie `general`,
 * `course-annual`, `course-short` (kurs + termin, telefon opcjonalny) i `business` (wycena dla firm).
 * - `fields`: pola w kolejności na ekranie; checkbox zgody jest zawsze na końcu;
 * - `phone`, `message`, `email` i inne klucze o nazwie pola nadpisują propsy z FIELDS;
 * - `hasCourse`: pole „Kurs” tylko do odczytu na górze (kurs roczny i krótki).
 */
export const COPY = {
  general: {
    title: 'Napisz do nas',
    lead: 'Odpowiemy na pytania o kursy, terminy i dofinansowanie.',
    submit: CTA_LABELS.sendQuestion,
    note: 'Telefon odbieramy codziennie od 9:00 do 20:00.',
    consentPurpose: 'odpowiedzi na wiadomość',
    consentMissing: 'Zaznacz zgodę. Bez niej nie możemy odpowiedzieć na wiadomość.',
    successTitle: 'Formularz działa w wersji testowej',
    successBody: (
      <>
        {BETA_NOTICE} Napisz lub zadzwoń: <ContactLink href={PHONE.href}>{PHONE.label}</ContactLink>, codziennie od
        9:00 do 20:00.
      </>
    ),
    fields: ['name', 'company', 'email', 'phone', 'message'],
    messageMissing: 'Napisz, w czym możemy pomóc.',
    phone: { label: 'Telefon (opcjonalnie)', hint: 'Podaj, jeśli wolisz rozmowę telefoniczną.', required: false },
    message: { label: 'Wiadomość', placeholder: 'np. Który kurs wybrać na początek?', required: true },
  },
  'course-annual': {
    title: 'Zapisz się na kurs roczny',
    lead: 'Wyślij zgłoszenie, a sekretariat umówi z Tobą rozmowę wstępną online. Opłatę wnosisz dopiero po przyjęciu.',
    submit: CTA_LABELS.sendEnrollment,
    note: 'Następny krok: 2 zdjęcia legitymacyjne wyślesz mailem.',
    consentPurpose: 'przeprowadzenia rekrutacji i kontaktu w jej sprawie',
    consentMissing: 'Zaznacz zgodę. Bez niej nie możemy przyjąć zgłoszenia.',
    successTitle: 'Formularz działa w wersji testowej',
    successBody: `${BETA_NOTICE} Żeby się zapisać, zadzwoń do sekretariatu.`,
    hasCourse: true,
    fields: ['name', 'company', 'email', 'phone', 'message'],
    phone: { label: 'Telefon', hint: 'Zadzwonimy, żeby umówić rozmowę wstępną.', required: true },
    message: { label: 'Pytanie (opcjonalnie)', placeholder: 'np. Czy mogę płacić w ratach?', required: false },
  },
  'course-short': {
    title: 'Zapisz się na kurs krótki',
    lead: 'Wyślij zgłoszenie, a w e-mailu dostaniesz potwierdzenie i informację o wpłacie.',
    submit: CTA_LABELS.sendEnrollment,
    note: 'Miejsce jest Twoje, gdy opłacisz kurs.',
    consentPurpose: 'obsługi zgłoszenia na kurs',
    consentMissing: 'Zaznacz zgodę. Bez niej nie możemy przyjąć zgłoszenia.',
    successTitle: 'Formularz działa w wersji testowej',
    successBody: `${BETA_NOTICE} Żeby się zapisać, zadzwoń do sekretariatu.`,
    hasCourse: true,
    fields: ['term', 'name', 'company', 'email', 'phone', 'message'],
    phone: { label: 'Telefon (opcjonalnie)', hint: 'Podaj, jeśli wolisz rozmowę telefoniczną.', required: false },
    message: { label: 'Dodatkowe informacje (opcjonalnie)', placeholder: 'np. Proszę o fakturę na firmę.', required: false },
  },
  business: {
    title: 'Zamów wycenę szkolenia dla zespołu',
    lead: 'Opisz krótko, czego ma się nauczyć zespół. Na tej podstawie ustalimy szczegóły potrzebne do przygotowania programu i wyceny.',
    submit: CTA_LABELS.sendQuote,
    note: 'Zapytanie nie zobowiązuje do zamówienia szkolenia.',
    consentPurpose: 'przygotowania wyceny szkolenia',
    consentMissing: 'Zaznacz zgodę. Bez niej nie możemy przygotować wyceny.',
    successTitle: 'Formularz działa w wersji testowej',
    successBody: `${BETA_NOTICE} Żeby zamówić wycenę, zadzwoń lub napisz do nas.`,
    fields: ['topic', 'message', 'participants', 'company', 'email', 'phone'],
    messageMissing: 'Opisz krótko, czego ma się nauczyć zespół.',
    message: {
      label: 'Potrzeby zespołu',
      placeholder: 'np. skład katalogów w InDesignie albo grafiki do kampanii',
      required: true,
    },
    email: { placeholder: 'np. anna@firma.pl' },
    phone: { label: 'Telefon (opcjonalnie)', hint: 'Podaj, jeśli wolisz rozmowę telefoniczną.', required: false },
  },
}

export const INITIAL_VALUES = {
  name: '',
  company: '',
  email: '',
  phone: '',
  message: '',
  topic: '',
  term: '',
  participants: '',
  consent: false,
}

/** Propsy pola dla danego typu formularza: wspólne z FIELDS, nadpisane tym, co podaje typ. */
export const fieldProps = (name, copy) => ({ ...FIELDS[name].props, ...copy[name] })

/** Zwraca komunikaty błędów pod kluczami nieprawidłowych pól, w kolejności pól na ekranie. */
export function validate(values, copy) {
  const errors = {}
  for (const name of copy.fields) {
    const error = FIELDS[name].check?.(values[name].trim(), fieldProps(name, copy), copy)
    if (error) errors[name] = error
  }
  if (!values.consent) errors.consent = copy.consentMissing
  return errors
}
