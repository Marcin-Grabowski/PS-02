import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'

/**
 * Blok „error1” z shadcn (beste.dev/r-base/error1), dostosowany do projektu: zwykłe <a> zamiast next/link,
 * przyciski z buttonVariants (design system), typografia z tokenów, opcjonalna grafika nad kodem błędu.
 */
export function Error1({
  code,
  heading,
  description,
  image,
  buttons = [],
  linksLabel,
  links = [],
  className,
}) {
  return (
    <section className={cn('section-gutter flex w-full justify-center pb-16 lg:pb-24', className)}>
      <div className="section-container flex max-w-2xl flex-col items-center text-center">
        {image && (
          <img src={image.src} alt={image.alt ?? ''} width={image.width} height={image.height} className="mb-6 h-auto w-full max-w-sm" />
        )}

        {code && <p className="text-h1 text-muted-foreground">{code}</p>}

        {heading && <h1 className="mt-4 text-h2">{heading}</h1>}

        {description && <p className="mt-4 max-w-xl text-subtitle text-muted-foreground">{description}</p>}

        {buttons.length > 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {buttons.map((button) => (
              <a key={button.label} href={button.href} className={buttonVariants({ variant: button.variant })}>
                {button.icon && <button.icon aria-hidden="true" />}
                {button.label}
              </a>
            ))}
          </div>
        )}

        {links.length > 0 && (
          <div className="mt-12 w-full border-t pt-8">
            {linksLabel && <p className="text-body-sm font-medium text-muted-foreground">{linksLabel}</p>}
            <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="group/error1 inline-flex items-center gap-1.5 text-body-md text-foreground transition-colors hover:text-link-hover">
                    {link.label}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/error1:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
