import { useEffect, useId, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { COPY, INITIAL_VALUES, fieldProps, validate } from '@/components/contact-form-config.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Checkbox } from '@/components/ui/checkbox.jsx'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Wrapper } from '@/components/ui/wrapper.jsx'
import { PHONES } from '@/lib/contact.js'
import { PRIVACY_PATH } from '@/site/routes.js'
import { linkProps } from '@/lib/link-props.js'
import checkCircleIcon from '@/assets/icons/check-circle.svg'
import errorIcon from '@/assets/icons/error.svg'

const PHONE = PHONES[0]

/** A field with a label, hint and error; the error replaces the hint (like Input state=invalid). */
function FormField({ id, label, hint, error, control: Control = Input, ...controlProps }) {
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
        // No role="alert": errors are collected by the summary, which receives focus after submit.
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

/** Error summary and submit error (Figma: error-summary, send-error). Receives focus when it appears. */
function Notice({ ref, children }) {
  return (
    <div
      ref={ref}
      role="alert"
      tabIndex={-1}
      className="flex items-start gap-3 rounded-xl border border-error-border bg-page p-4 text-body-sm text-destructive outline-none"
    >
      {/* Figma: 24 px glyph in a 20 px box (the negative margin keeps the text offset). */}
      <Icon src={errorIcon} size={24} className="-m-0.5" />
      <p className="min-w-0 flex-1">{children}</p>
    </div>
  )
}

/**
 * Figma: Contact form (type=general | course-annual | course-short | business; state=default | error | sending |
 * failed | success).
 * The states follow from `onSubmit`: resolved promise → success, rejected → failed (the data stays in the fields,
 * the button reads "Wyślij ponownie"). After failed validation it shows an error summary and errors under the
 * fields. `onSubmit(values)` is required and must return a promise.
 * `showHeader` and `showNote` turn off the card header and the note under the button (the section has its own).
 * `course` (course-annual and course-short) is the course name in the read-only "Kurs" field; it is also passed to
 * `onSubmit` with the field values. `terms` (course-short) is the list of dates in the "Termin" field.
 * `initialMessage` (optional) prefills the message field; the user can change it.
 */
export function ContactForm({
  type = 'general',
  course,
  showHeader = true,
  showNote = true,
  terms,
  initialMessage = '',
  onSubmit,
  className,
}) {
  const copy = COPY[type]
  const summaryLabel = (field) =>
    field === 'consent' ? 'Zgoda' : fieldProps(field, copy).label.replace(' (opcjonalnie)', '')
  const uid = useId()
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => setHydrated(true), [])
  const [values, setValues] = useState({ ...INITIAL_VALUES, message: initialMessage })
  const [submitted, setSubmitted] = useState(false)
  const [summary, setSummary] = useState([])
  const [status, setStatus] = useState('idle') // idle | sending | failed | success
  const summaryRef = useRef(null)
  const failedRef = useRef(null)
  const successRef = useRef(null)

  // Errors under the fields are recalculated live after the first submit attempt; the summary is frozen.
  const errors = submitted ? validate(values, copy) : {}
  const sending = status === 'sending'

  // After the view changes, focus moves to the message so screen reader and keyboard users are not left in an empty
  // spot.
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
      setStatus('idle') // the old submit error disappears, only the error summary remains
      return
    }
    setStatus('sending')
    // Only the fields of this form type, plus consent.
    const data = Object.fromEntries([...copy.fields, 'consent'].map((field) => [field, values[field]]))
    try {
      await onSubmit(copy.hasCourse ? { ...data, course } : data)
      setStatus('success')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <div className={cn('flex w-full flex-col gap-6 rounded-2xl bg-card p-6 shadow-sm md:p-8', className)}>
      {summary.length > 0 && (
        <Notice ref={summaryRef}>
          Popraw pola, żeby wysłać formularz: {summary.map(summaryLabel).join(', ')}.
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
          {/* h2: only the Kontakt page shows the card header, right under the h1 (other sections have their own). */}
          <h2 className="text-h4">{copy.title}</h2>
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
            {copy.hasCourse && <FormField id={id('course')} label="Kurs" name="course" value={course} readOnly />}
            {copy.fields.map((field) => (
              <FormField
                key={field}
                {...fieldProps(field, copy)}
                {...(field === 'term' && { options: terms })}
                {...bind(field)}
              />
            ))}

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
                  <a
                    {...linkProps(PRIVACY_PATH)}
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
              // Until React starts, the button is natively disabled: a plain submit of this form would put the
              // personal data into the URL. Later `focusableWhenDisabled` keeps focus on it while sending.
              disabled={!hydrated || sending}
              focusableWhenDisabled={hydrated}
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
