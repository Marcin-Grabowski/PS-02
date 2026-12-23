import { useId } from 'react'
import checkIcon from '@/assets/icons/check.svg'
import { ContactLink } from '@/components/ui/contact-link.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import { ADDRESS, SEKRETARIAT_EMAIL } from '@/lib/contact.js'

// The full text of the procedure (publishingschool.pl/procedura-reklamacyjna/) edited into plainer language. Changing
// the wording of the rules requires the school's approval.
const RULES = [
  {
    title: 'Kiedy i jak złożyć reklamację',
    paragraphs: [
      'Jako uczestnik kursu masz prawo złożyć reklamację, jeśli uważasz, że usługa szkoleniowa nie została zrealizowana zgodnie z ofertą kursową.',
      'Na reklamację masz 14 dni kalendarzowych od dnia zakończenia szkolenia. Złóż ją na piśmie listem poleconym albo e-mailem.',
      <>
        List polecony: Publishing School, {ADDRESS}.
        <br />
        E-mail: <ContactLink href={`mailto:${SEKRETARIAT_EMAIL}?subject=Reklamacja`}>{SEKRETARIAT_EMAIL}</ContactLink>
      </>,
    ],
  },
  {
    title: 'Co wpisać w zgłoszeniu',
    items: [
      'Twoje imię, nazwisko i adres zamieszkania. Jeśli zgłasza firma: jej nazwę i adres siedziby.',
      'Czego dotyczy reklamacja: nazwę szkolenia, termin i osobę prowadzącą.',
      'Uzasadnienie merytoryczne i formalne.',
    ],
  },
  {
    title: 'Jak rozpatrujemy reklamację',
    paragraphs: [
      'Każdą reklamację złożoną prawidłowo, czyli zgodnie z tą procedurą, rozpatrzymy z należytą starannością.',
      'Aby ocena szkolenia była obiektywna, porównamy Twoją reklamację z ocenami i opiniami pozostałych uczestników tego szkolenia: z pisemnej ewaluacji przeprowadzanej po każdym szkoleniu lub z e-maili, które od nich otrzymaliśmy.',
      'Nie będziemy mogli uwzględnić reklamacji, jeśli wyrażona w niej opinia rażąco odbiega od ocen pozostałych uczestników szkolenia.',
    ],
  },
  {
    title: 'Kiedy dostaniesz odpowiedź',
    paragraphs: [
      'Odpowiemy na piśmie w ciągu 14 dni kalendarzowych od dnia, w którym wpłynie reklamacja.',
      'W uzasadnionych przypadkach termin może się wydłużyć, gdy potrzebujemy konsultacji prawnej lub opinii rzeczoznawcy.',
      'Odpowiedź wyślemy listem poleconym albo e-mailem, zależnie od tego, który sposób kontaktu wolisz.',
    ],
  },
  {
    title: 'Co proponujemy, gdy uznamy reklamację',
    paragraphs: ['Zaproponujemy jedną z form rekompensaty:'],
    items: [
      'uzupełnienie szkolenia,',
      'obniżenie pierwotnie ustalonej ceny,',
      'rabat na kolejną usługę szkoleniową,',
      'inną formę uzgodnioną z Tobą.',
    ],
  },
  {
    title: 'Postanowienia ogólne',
    paragraphs: [
      '„Publishing School” Placówka Kształcenia Ustawicznego z siedzibą w Krakowie, ul. Kosynierów 15B (REGON 388971036), prowadzi roczne kompleksowe kursy i krótkie kursy specjalistyczne: stacjonarnie, hybrydowo i zdalnie (online).',
      'Procedura reklamacji ma zapewnić stałą, wysoką jakość naszych szkoleń i budować dobre relacje z uczestnikami.',
      'Szacunek dla każdego uczestnika i ochrona jego praw konsumenckich są dla nas priorytetem. Procedura jest też integralnie związana z ochroną prawa Publishing School do dobrego wizerunku.',
    ],
  },
]

/** Card as in "Dane szkoły" (SchoolDetails): white, shadow from md. */
function RuleCard({ title, paragraphs = [], items }) {
  const titleId = useId()

  return (
    <article
      aria-labelledby={titleId}
      className="flex min-w-0 flex-col gap-4 rounded-3xl bg-card p-6 text-foreground md:shadow-sm"
    >
      <h3 id={titleId} className="text-subtitle font-semibold text-balance">
        {title}
      </h3>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className="text-body-md">
          {paragraph}
        </p>
      ))}
      {items && (
        <ul className="flex flex-col text-body-md">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-1 py-1">
              <Icon src={checkIcon} className="text-icon-brand" />
              <span className="min-w-0 flex-1">{item}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

/** The full complaint rules: cards in two columns from `md`, stacked on mobile. */
export default function ComplaintRules() {
  return (
    <section aria-labelledby="complaint-rules-title" className="section-gutter flex flex-col items-center py-12">
      <div className="section-container flex flex-col gap-8 lg:gap-12">
        <h2
          id="complaint-rules-title"
          className="text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) text-balance sm:text-center sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)"
        >
          Pełne zasady reklamacji
        </h2>
        <div className="grid gap-4 md:grid-cols-2 md:gap-8">
          {RULES.map((rule) => (
            <RuleCard key={rule.title} {...rule} />
          ))}
        </div>
      </div>
    </section>
  )
}
