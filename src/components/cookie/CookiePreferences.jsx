import { useId } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { cookieDialog } from '@/components/cookie/cookie-dialog.js'
import { Button } from '@/components/ui/button.jsx'
import { Switch } from '@/components/ui/switch.jsx'

/** A single category: name, description and switch. */
function CookieCategory({ title, description, ...switchProps }) {
  const id = useId()
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-border p-4">
      <div className="flex min-w-0 flex-col gap-1">
        <p id={`${id}-title`} className="text-body-md font-semibold">
          {title}
        </p>
        <p id={`${id}-description`} className="text-body-sm text-muted-foreground">
          {description}
        </p>
      </div>
      <Switch aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`} {...switchProps} />
    </div>
  )
}

/** Cookie settings dialog. Opened by any <Dialog.Trigger handle={cookieDialog}>. */
export default function CookiePreferences({ onSave, finalFocus }) {
  return (
    <Dialog.Root handle={cookieDialog}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-60 bg-black/20" />
        <Dialog.Popup
          finalFocus={finalFocus}
          className="fixed top-1/2 left-1/2 z-60 flex max-h-[calc(100dvh-2rem)] w-[min(32rem,calc(100%-2rem))] -translate-1/2 flex-col gap-4 overflow-y-auto rounded-2xl bg-card p-6 shadow-md outline-none"
        >
          <Dialog.Title className="text-h4">Ustawienia cookies</Dialog.Title>
          <Dialog.Description className="text-body-md">
            Nie używamy cookies analitycznych ani reklamowych, dlatego nie ma tu nic do włączenia.
          </Dialog.Description>
          <CookieCategory
            title="Niezbędne"
            description="Zapamiętują Twój wybór w tym oknie. Są zawsze włączone."
            checked
            disabled
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Dialog.Close render={<Button variant="outline" />}>Zamknij</Dialog.Close>
            <Dialog.Close render={<Button />} onClick={() => onSave('custom')}>
              Zapisz ustawienia
            </Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
