import { useEffect, useId, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button.jsx'
import { Checkbox } from '@/components/ui/checkbox.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'
import { PHONES } from '@/lib/contact.js'
import { linkProps } from '@/lib/link-props.js'
import checkCircleIcon from '@/assets/icons/check-circle.svg'
import errorIcon from '@/assets/icons/error.svg'

const PHONE = PHONES[0]

/**
 * Treści i reguły pól zależne od typu formularza (Figma: Contact form, `type`). Na razie `general`
 * i `course-annual`; course-short i business dojdą razem ze swoimi stronami.
 * - `phone` i `message`: etykieta, podpowiedź lub placeholder i to, czy pole jest wymagane;
 * - `hasCourse`: pole „Kurs” tylko do odczytu na górze (kurs roczny).
 */
const COPY = {
  general: {
    title: 'Napisz do nas',
    lead: 'Odpowiemy na pytania o kursy, terminy i dofinansowanie.',
    submit: 'Wyślij wiadomość',
    note: 'Telefon odbieramy codziennie od 9:00 do 20:00.',
    consentPurpose: 'odpowiedzi na wiadomość',
    consentMissing: 'Zaznacz zgodę. Bez niej nie możemy odpowiedzieć na wiadomość.',
    successTitle: 'Dziękujemy za wiadomość',
    successBody: (
      <>
        Potwierdzenie wysłaliśmy na Twój e-mail. Jeśli sprawa jest pilna, zadzwoń:{' '}
        <ContactLink href={PHONE.href}>{PHONE.label}</ContactLink>, codziennie od 9:00 do 20:00.
      </>
    ),
    phone: { label: 'Telefon (opcjonalnie)', hint: 'Podaj, jeśli wolisz rozmowę telefoniczną.', required: false },
    message: { label: 'Wiadomość', placeholder: 'np. Który kurs wybrać na początek?', required: true },
  },
  'course-annual': {
    title: 'Zapisz się na kurs roczny',
    lead: 'Wyślij zgłoszenie, a sekretariat umówi z Tobą rozmowę wstępną online. Opłatę wnosisz dopiero po przyjęciu.',
    submit: 'Wyślij zgłoszenie',
    note: 'Następny krok: 2 zdjęcia legitymacyjne wyślesz mailem.',
    consentPurpose: 'przeprowadzenia rekrutacji i kontaktu w jej sprawie',
    consentMissing: 'Zaznacz zgodę. Bez niej nie możemy przyjąć zgłoszenia.',
    successTitle: 'Dziękujemy za zgłoszenie',
    successBody:
      'Potwierdzenie wysłaliśmy na Twój e-mail. Teraz wyślij 2 zdjęcia legitymacyjne na adres z potwierdzenia. Potem sekretariat zadzwoni, żeby umówić rozmowę wstępną online.',
    hasCourse: true,
    phone: { label: 'Telefon', hint: 'Zadzwonimy, żeby umówić rozmowę wstępną.', required: true },
    message: { label: 'Pytanie (opcjonalnie)', placeholder: 'np. Czy mogę płacić w ratach?', required: false },
  },
}

// Nazwy pól w podsumowaniu błędów (bez dopisku „opcjonalnie”).
const SUMMARY_LABELS = {
  name: 'Imię i nazwisko',
  email: 'E-mail',
  phone: 'Telefon',
  message: 'Wiadomość',
  consent: 'Zgoda',
}

const INITIAL_VALUES = { name: '', company: '', email: '', phone: '', message: '', consent: false }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^\+?[\d\s()-]+$/

/** Zwraca komunikaty błędów (Figma: opis komponentu Contact form) pod kluczami nieprawidłowych pól. */
function validate(values, copy) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Wpisz imię i nazwisko.'
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Wpisz adres e-mail w formacie nazwa@domena.pl.'
  }
  const phone = values.phone.trim()
  const phoneInvalid = phone && (!PHONE_PATTERN.test(phone) || phone.replace(/\D/g, '').length < 9)
  if (phoneInvalid || (copy.phone.required && !phone)) {
    errors.phone = 'Wpisz numer telefonu, np. 600 100 200.'
  }
  if (copy.message.required && !values.message.trim()) errors.message = 'Napisz, w czym możemy pomóc.'
  if (!values.consent) errors.consent = copy.consentMissing
  return errors
}

/** Pole z etykietą, podpowiedzią i błędem; błąd zastępuje podpowiedź (jak Input state=invalid). */
function TextField({ id, label, hint, error, control: Control = Input, ...controlProps }) {
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  return (
    <Field className="gap-2">
      <FieldLabel htmlFor={id} className="text-xs leading-4 font-normal">
        {label}
      </FieldLabel>
      <Control
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        {...controlProps}
      />
      {error ? (
        // Bez role="alert": błędy zbiera podsumowanie, które dostaje fokus po wysłaniu.
        <FieldError id={errorId} role={undefined} className="text-xs leading-4">
          {error}
        </FieldError>
      ) : hint ? (
        <FieldDescription id={hintId} className="text-xs leading-4">
          {hint}
        </FieldDescription>
      ) : null}
    </Field>
  )
}

/** Podsumowanie błędów i błąd wysyłki (Figma: error-summary, send-error). Dostaje fokus po pojawieniu się. */
function Notice({ ref, children }) {
  return (
    <div
      ref={ref}
      role="alert"
      tabIndex={-1}
      className="flex items-start gap-3 rounded-xl border border-error-border bg-page p-4 text-body-sm text-destructive outline-none"
    >
      {/* Figma: glif 24 px w polu 20 px (ujemny margines zachowuje przesunięcie tekstu). */}
      <Icon src={errorIcon} size={24} className="-m-0.5" />
      <p className="min-w-0 flex-1">{children}</p>
    </div>
  )
}

/**
 * Figma: Contact form (type=general | course-annual; state=default | error | sending | failed | success).
 * Stany wynikają z `onSubmit`: obietnica spełniona → success, odrzucona → failed (dane zostają
 * w polach, przycisk „Wyślij ponownie”). Po nieudanej walidacji pokazuje podsumowanie błędów
 * i błędy pod polami. `onSubmit(values)` jest wymagane i musi zwracać obietnicę.
 * `showHeader` i `showNote` wyłączają nagłówek karty i notkę pod przyciskiem (sekcja ma własne).
 * `course` (tylko course-annual) to nazwa kursu w polu „Kurs” tylko do odczytu; trafia też do
 * `onSubmit` razem z wartościami pól.
 */
export function ContactForm({ type = 'general', course, showHeader = true, showNote = true, onSubmit, className }) {
  const copy = COPY[type]
  const uid = useId()
  const [values, setValues] = useState(INITIAL_VALUES)
  const [submitted, setSubmitted] = useState(false)
  const [summary, setSummary] = useState([])
  const [status, setStatus] = useState('idle') // idle | sending | failed | success
  const summaryRef = useRef(null)
  const failedRef = useRef(null)
  const successRef = useRef(null)

  // Błędy pod polami są liczone na bieżąco po pierwszej próbie wysłania; podsumowanie jest zamrożone.
  const errors = submitted ? validate(values, copy) : {}
  const sending = status === 'sending'

  // Po zmianie widoku fokus trafia na komunikat, żeby czytnik i klawiatura nie zostały w pustym miejscu.
  useEffect(() => {
    if (summary.length) summaryRef.current?.focus()
  }, [summary])
  useEffect(() => {
    if (status === 'failed') failedRef.current?.focus()
    if (status === 'success') successRef.current?.focus()
  }, [status])

  const id = (field) => `${uid}-${field}`
  const bind = (field) => ({
    id: id(field),
    name: field,
    value: values[field],
    error: errors[field],
    onChange: (event) => setValues((current) => ({ ...current, [field]: event.target.value })),
  })

  async function handleSubmit(event) {
    event.preventDefault()
    if (sending) return
    setSubmitted(true)
    const invalid = Object.keys(validate(values, copy))
    setSummary(invalid)
    if (invalid.length) {
      setStatus('idle') // znika stary błąd wysyłki, zostaje tylko podsumowanie błędów
      return
    }
    setStatus('sending')
    try {
      await onSubmit(copy.hasCourse ? { ...values, course } : values)
      setStatus('success')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <div className={cn('flex w-full flex-col gap-6 rounded-2xl bg-card p-6 shadow-sm md:p-8', className)}>
      {summary.length > 0 && (
        <Notice ref={summaryRef}>
          Popraw pola, żeby wysłać formularz: {summary.map((field) => SUMMARY_LABELS[field]).join(', ')}.
        </Notice>
      )}
      {status === 'failed' && (
        <Notice ref={failedRef}>
          Nie udało się wysłać formularza. Twoje dane zostały w polach. Spróbuj ponownie albo zadzwoń:{' '}
          <ContactLink href={PHONE.href}>{PHONE.label}</ContactLink>.
        </Notice>
      )}

      {showHeader && (
        <div className="flex flex-col gap-2">
          <h3 className="text-h4">{copy.title}</h3>
          <p className="text-body-md text-muted-foreground">{copy.lead}</p>
        </div>
      )}

      {status === 'success' ? (
        <div
          ref={successRef}
          role="status"
          tabIndex={-1}
          className="flex flex-col gap-3 rounded-xl bg-page p-6 text-body-md outline-none"
        >
          <Wrapper>
            <Icon src={checkCircleIcon} />
          </Wrapper>
          <p className="font-semibold">{copy.successTitle}</p>
          <p>{copy.successBody}</p>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            {copy.hasCourse && <TextField id={id('course')} label="Kurs" name="course" value={course} readOnly />}
            <TextField label="Imię i nazwisko" placeholder="np. Anna Nowak" autoComplete="name" required {...bind('name')} />
            <TextField
              label="Firma (opcjonalnie)"
              placeholder="np. Przykładowa sp. z o.o."
              hint="Podaj nazwę firmy, jeśli pytasz o szkolenie zespołu lub potrzebujesz faktury na firmę."
              autoComplete="organization"
              {...bind('company')}
            />
            <TextField
              label="E-mail"
              type="email"
              placeholder="np. anna@przyklad.pl"
              autoComplete="email"
              required
              {...bind('email')}
            />
            <TextField
              label={copy.phone.label}
              type="tel"
              placeholder="np. 600 100 200"
              hint={copy.phone.hint}
              autoComplete="tel"
              required={copy.phone.required}
              {...bind('phone')}
            />
            <TextField
              label={copy.message.label}
              control={Textarea}
              placeholder={copy.message.placeholder}
              required={copy.message.required}
              {...bind('message')}
            />

            <div className="flex flex-col gap-2">
              <Field orientation="horizontal" className="items-start gap-3">
                <Checkbox
                  id={id('consent')}
                  name="consent"
                  required
                  checked={values.consent}
                  onCheckedChange={(consent) => setValues((current) => ({ ...current, consent }))}
                  aria-invalid={errors.consent ? true : undefined}
                  aria-describedby={errors.consent ? `${id('consent')}-error` : undefined}
                />
                <FieldLabel htmlFor={id('consent')} className="block text-sm leading-5 font-normal">
                  Wyrażam zgodę na przetwarzanie moich danych osobowych przez Publishing School w celu{' '}
                  {copy.consentPurpose}. Szczegóły w{' '}
                  {/* Strona polityki prywatności jeszcze nie istnieje, więc link nie ma `href` i jest wyłączony (bez podkreślenia). */}
                  <a
                    {...linkProps()}
                    className="underline decoration-from-font [text-underline-position:from-font] aria-disabled:no-underline"
                  >
                    polityce prywatności
                  </a>
                  .
                </FieldLabel>
              </Field>
              {errors.consent && (
                <FieldError id={`${id('consent')}-error`} role={undefined} className="pl-8 text-xs leading-4">
                  {errors.consent}
                </FieldError>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Button
              type="submit"
              disabled={sending}
              focusableWhenDisabled
              className="w-full data-disabled:pointer-events-none data-disabled:opacity-50"
            >
              {sending ? 'Wysyłanie…' : status === 'failed' ? 'Wyślij ponownie' : copy.submit}
            </Button>
            {showNote && <p className="text-body-sm text-muted-foreground">{copy.note}</p>}
          </div>
        </form>
      )}
    </div>
  )
}
