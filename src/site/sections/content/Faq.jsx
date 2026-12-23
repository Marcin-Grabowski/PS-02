import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'

/**
 * Figma: Section / Text + accordion (6673:96326), surface=light. From lg two 1fr columns with a 32 px gap
 * (eyebrow, heading and lead on the left, Accordion on the right), one column below. Vertical padding 48 px. The
 * first question is open, as in the mockup. This is the FAQ pattern for the whole site (Rekrutacja, annual course
 * pages), so only the content and `id` change.
 * `items`: [{ question, answer }]; `id` (e.g. "faq", an anchor menu target) and `className` (e.g. anchor-top) go
 * to the <section>. This pattern has no dark variant (card with a gradient) and no tiles from Panel / Text +
 * accordion; the dark accordion on a gradient is only on course pages (CourseProgram).
 * `cta` ({ label, href }, outline button) and `note` (a line under it) are optional: the FAQ on the Dofinansowanie
 * page has them (6673:96174).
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
            // cn: without merging classes, `border-transparent` from the base beats the variant's border color.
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
