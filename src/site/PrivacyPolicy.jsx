import { LegalDocument } from '@/components/legal-document.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import PageBreadcrumb from '@/site/sections/layout/PageBreadcrumb.jsx'
import { PRIVACY_PATH } from '@/site/routes.js'

const title = 'Polityka prywatności'
const email = 'krystyna@publishingschool.pl'
const sections = [
  {
    id: 'administrator',
    title: 'Administrator danych',
    paragraphs: [
      'Za dane osobowe w Publishing School odpowiada dyrektor szkoły, Krystyna Nowak-Wawszczak.',
      <>Z administratorem możesz się skontaktować pod numerem <a className="underline" href="tel:+48504068626">504 068 626</a> lub mailowo na adres <a className="underline break-words" href={`mailto:${email}`}>{email}</a>.</>,
    ],
  },
  {
    id: 'zakres-danych',
    title: 'Jakie dane przechowujemy?',
    paragraphs: ['Jeśli wyrazisz zgodę, przechowujemy dane podane przy zapisie. Ich zakres zależy od rodzaju zgłoszenia.'],
    list: ['Newsletter — imię i adres e-mail.', 'Kurs — imię, nazwisko, adres e-mail i numer telefonu.'],
  },
  {
    id: 'ochrona',
    title: 'Jak chronimy dane?',
    paragraphs: ['Szkoła chroni dane osobowe. Udostępnia je wyłącznie uprawnionym organom, gdy wymagają tego przepisy. Przetwarzanie obejmuje zbieranie, przechowywanie, opracowywanie i usuwanie danych, a także ich udostępnianie zgodnie z prawem, w szczególności z RODO.'],
  },
  {
    id: 'cookies',
    title: 'Pliki cookies',
    paragraphs: [
      'Strona nie używa plików cookies analitycznych ani reklamowych i nie ładuje skryptów śledzących.',
      'W pamięci Twojej przeglądarki zapisujemy tylko wybór z okna cookies, żeby nie pokazywać go przy każdej wizycie. Ustawienia otworzysz przyciskiem „Ustawienia cookies” w stopce, a zapis usuniesz, czyszcząc dane witryny w przeglądarce.',
    ],
  },
  {
    id: 'prawa',
    title: 'Twoje prawa',
    paragraphs: ['Jeśli zapisujesz się na kurs lub otrzymujesz newsletter, możesz skorzystać z następujących praw.'],
    list: ['Sprawdzić dane przekazane szkole.', 'Zapytać, w jakim celu szkoła ich używa i jak długo będzie je przechowywać.', 'Poprosić e-mailem o usunięcie danych. W przypadku newslettera możesz też użyć linku rezygnacji na dole każdej wiadomości.'],
  },
]

export default function PrivacyPolicy() {
  usePageTitle(title)
  return (
    <>
      <PageBreadcrumb items={[{ label: title, href: PRIVACY_PATH }]} />
      <LegalDocument
        className="section-gutter py-8 max-sm:pt-0 md:py-12"
        heading={title}
        updated={null}
        contactEmail={null}
        navigationLabel="Spis treści"
        intro={<>Zasady ochrony danych osobowych w Publishing School zgodnie z rozporządzeniem (UE) 2016/679 (RODO). <a className="underline" href="https://publishingschool.pl/polityka-prywatnosci/">Pełny tekst polityki prywatności szkoły</a>.</>}
        sections={sections}
      />
    </>
  )
}
