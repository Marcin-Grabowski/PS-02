import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button.jsx'
import { cn } from '@/lib/utils'

/**
 * The "error1" block from shadcn (beste.dev/r-base/error1), adapted to the project: plain <a> instead of
 * next/link, buttons from buttonVariants (design system; inside cn(), because only cn() merges conflicting
 * classes), typography from the tokens, and an optional graphic (`media`) above the error code.
 */
export function Error1({
  code,
  heading,
  description,
  media,
  buttons = [],
  linksLabel,
  links = [],
  className,
}) {
  return (
    <section className={cn('section-gutter flex w-full justify-center', className)}>
      <div className="section-container flex max-w-2xl flex-col items-center text-center">
        {media && <div className="mb-8 flex flex-col items-center gap-2">{media}</div>}

        {code && <p className="text-h1 text-muted-foreground max-sm:text-(length:--text-h1-mobile) max-sm:leading-(--text-h1-mobile--line-height) max-sm:tracking-(--text-h1-mobile--letter-spacing)">{code}</p>}

        {heading && <h1 className="mt-4 text-h2 max-sm:text-(length:--text-h2-mobile) max-sm:leading-(--text-h2-mobile--line-height) max-sm:tracking-(--text-h2-mobile--letter-spacing)">{heading}</h1>}

        {description && <p className="mt-4 max-w-xl text-subtitle text-muted-foreground max-sm:text-lg max-sm:leading-7">{description}</p>}

        {buttons.length > 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {buttons.map((button) => (
              <a key={button.label} href={button.href} className={cn(buttonVariants({ variant: button.variant }))}>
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
                  <a href={link.href} className="group/error1 inline-flex items-center gap-1.5 rounded-xs text-body-md text-foreground outline-none hover:text-link-hover focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring max-sm:min-h-11">
                    {link.label}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/error1:translate-x-0.5 motion-reduce:transition-none" />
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
