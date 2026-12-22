import { useEffect, useState } from 'react'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Icon } from '@/components/ui/icon.jsx'
import contentCopyIcon from '@/assets/icons/content-copy.svg'
import facebookIcon from '@/assets/images/facebook.svg'
import linkedinGlyph from '@/assets/images/linkedin-glyph.svg'

// Link do okna udostępniania serwisu: zwykły odnośnik, bez skryptów i ciasteczek serwisu na naszej stronie.
const FACEBOOK_SHARE = 'https://www.facebook.com/sharer/sharer.php?u='
const LINKEDIN_SHARE = 'https://www.linkedin.com/sharing/share-offsite/?url='
const LINK_CLASS =
  'flex size-11 shrink-0 items-center justify-center rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring'

/**
 * Pasek pod artykułem: tagi po lewej (tylko gdy artykuł je ma, `tags`), po prawej „Kopiuj link” i udostępnianie
 * na Facebooku i LinkedInie (ikony jak w stopce, cel dotykowy 44 px). Po skopiowaniu napis przycisku zmienia się
 * na „Skopiowano”, a czytnik ekranu dostaje komunikat (role="status").
 */
export default function ArticleShare({ tags = [] }) {
  const [copied, setCopied] = useState(false)
  const url = encodeURIComponent(window.location.href)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
    } catch {
      // Bez uprawnień do schowka przycisk nic nie zmienia; adres jest w pasku przeglądarki.
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 border-t border-border pt-4 sm:justify-between">
      {tags.length > 0 && (
        <ul aria-label="Tagi" className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag}>
              <Badge variant="outline" color="neutral">
                {tag}
              </Badge>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:ml-auto">
        <Button variant="outline" onClick={copyLink} className="max-lg:min-h-11">
          <Icon src={contentCopyIcon} />
          {copied ? 'Skopiowano' : 'Kopiuj link'}
        </Button>
        <span role="status" className="sr-only">
          {copied ? 'Link skopiowany do schowka' : ''}
        </span>
        <a
          href={`${FACEBOOK_SHARE}${url}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Udostępnij na Facebooku (nowa karta)"
          className={LINK_CLASS}
        >
          <img src={facebookIcon} alt="" className="block size-8 max-w-none" />
        </a>
        <a
          href={`${LINKEDIN_SHARE}${url}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Udostępnij na LinkedInie (nowa karta)"
          className={LINK_CLASS}
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-icon-brand">
            <img src={linkedinGlyph} alt="" className="block h-5 w-[20.054px] max-w-none" />
          </span>
        </a>
      </div>
    </div>
  )
}
