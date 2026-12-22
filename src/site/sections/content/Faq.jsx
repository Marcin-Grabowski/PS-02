import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'

/**
 * Figma: Section / Text + accordion (6673:96326), surface=light. Od lg dwie kolumny po 1fr z odstępem
 * 32 px (nadtytuł, nagłówek i lead po lewej, Accordion po prawej), niżej jedna kolumna. Padding
 * pionowy 48 px. Pierwsze pytanie jest otwarte, jak w makiecie. To wzór FAQ dla całego serwisu
 * (Rekrutacja, strony kursów rocznych), więc zmieniają się tylko treść i `id`.
 * `items`: [{ question, answer }]; `id` (np. „faq”, cel linku w menu kotwic) i `className` (np. anchor-top)
 * trafiają na <section>. Wariantu dark (karta z gradientem) i kafelków z Panel / Text + accordion
 * ten wzór nie ma; ciemny akordeon na gradiencie jest tylko na stronach kursów (CourseProgram).
 * `cta` ({ label, href }, przycisk obrysowany) i `note` (dopisek pod nim) są opcjonalne: ma je FAQ
 * na podstronie Dofinansowanie (6673:96174).
 */
export default function Faq({ id, className, title, description, items, cta, note }) {
  return (
    <section
      id={id}
      aria-labelledby="faq-title"
      className={cn('section-gutter flex flex-col items-center py-12', className)}
    >
      <div className="section-container grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-4 self-start">
          <Badge variant="ghost" color="neutral">
            FAQ
          </Badge>
          <h2 id="faq-title" className="text-(length:--text-h2-mobile) leading-(--text-h2-mobile--line-height) font-semibold tracking-(--text-h2-mobile--letter-spacing) sm:text-h2 sm:leading-(--text-h2--line-height) sm:tracking-(--text-h2--letter-spacing)">
            {title}
          </h2>
          <p className="text-body-md text-muted-foreground">{description}</p>
          {cta && (
            // cn: bez scalenia klas `border-transparent` z bazy wygrywa z kolorem obramowania wariantu.
            <a href={cta.href} className={cn(buttonVariants({ variant: 'outline' }))}>
              {cta.label}
            </a>
          )}
          {note && <p className="text-xs text-foreground">{note}</p>}
        </div>
        <Accordion defaultValue={[0]}>
          {items.map(({ question, answer }, index) => (
            <AccordionItem key={question} value={index}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
