import { cn } from '@/lib/utils'

/**
 * A phone number (`tel:`), e-mail (`mailto:`) or web address within running text. It takes the parent's text
 * color, so it works on light and dark backgrounds, and the underline sets it apart from plain text (WCAG 1.4.1);
 * on hover the color changes to link-hover and the line thickens to 2 px (as in Link tertiary); on a dark
 * background the color stays and only the line thickens. A phone number does not break, and a long e-mail address
 * may break on a narrow screen (320 px reflow). `inverse` changes the focus color for dark backgrounds.
 * In the footer and in lists the same data has its own style (Link tertiary).
 */
export function ContactLink({ href, inverse = false, className, children, ...props }) {
  return (
    <a
      href={href}
      className={cn(
        'rounded-xs underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2',
        href.startsWith('tel:') ? 'whitespace-nowrap' : 'wrap-break-word',
        // Hover as in Link tertiary (footer, contact list): link-hover color and a 2 px line; on a dark background
        // only the line thickness changes.
        inverse
          ? 'hover:decoration-2 focus-visible:outline-ring-inverse'
          : 'hover:text-link-hover hover:decoration-2 focus-visible:outline-ring',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}
