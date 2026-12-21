import { House } from 'lucide-react'
import { Error1 } from '@/components/beste/block/error1.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { Logo } from '@/components/ui/logo.jsx'
import {
  ADMISSIONS_PATH,
  BLOG_PATH,
  CONTACT_PATH,
  HOME_PATH,
  SHORT_COURSES_PATH,
} from '@/site/routes.js'

const TITLE = 'Nie znaleziono strony'

/** Strona 404: pokazywana pod każdym adresem, którego nie obsługuje router (App.jsx). */
export default function NotFound() {
  usePageTitle(`404 – ${TITLE}`)

  return (
    <>
      <Error1
        className="min-h-svh items-center pt-28 pb-8"
        code="404"
        heading={TITLE}
        description="Strona, której szukasz, została przeniesiona, zmieniła adres albo nigdy nie istniała. Sprawdź adres lub wybierz jedną z podstron poniżej."
        media={
          <>
            <Logo className="h-16 w-[214.4px]" />
            <p className="text-body-md font-semibold">Szkoła grafiki komputerowej</p>
          </>
        }
        buttons={[
          { label: 'Wróć na stronę główną', href: HOME_PATH, icon: House },
          { label: 'Kontakt', href: CONTACT_PATH, variant: 'outline' },
        ]}
        linksLabel="Popularne podstrony"
        links={[
          { label: 'Kursy krótkie', href: SHORT_COURSES_PATH },
          { label: 'Rekrutacja', href: ADMISSIONS_PATH },
          { label: 'Blog', href: BLOG_PATH },
        ]}
      />
    </>
  )
}
