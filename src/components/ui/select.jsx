import { Select as SelectPrimitive } from '@base-ui/react/select'
import { Icon } from '@/components/ui/icon.jsx'
import checkIcon from '@/assets/icons/check-20.svg'
import arrowDownIcon from '@/assets/icons/keyboard-arrow-down.svg'
import arrowUpIcon from '@/assets/icons/keyboard-arrow-up.svg'
import { cn } from '@/lib/utils'

// `pill` to Figma: Tabs type=mobile (7045:134548 zamknięta, 7045:134547 otwarta): pigułka 48 px w kolorach
// magenta/100 (pole) i magenta/50 (lista), strzałka 24 px, lista przypięta do dołu ekranu z promieniem 24 px u góry, cieniem i pozycjami
// 48 px (hover: tekst i ikona w kolorze primary, Tabs / Item type=option). `field` to pole formularza.
const VARIANTS = {
  field: { trigger: '', backdrop: '', positioner: '', popup: '', item: '', iconSize: 16 },
  pill: {
    trigger:
      'h-12 rounded-full border-transparent bg-icon-brand-bg px-5 py-3 text-btn-primary-inverse-text hover:border-transparent hover:bg-icon-brand-bg data-popup-open:border-transparent data-popup-open:ring-0',
    // Lista jest przypięta do dołu ekranu (nie do pola): `!` nadpisuje pozycję, którą Base UI wpisuje w style.
    // Przyciemnienie strony pod otwartą listą: czerń 20%.
    backdrop: 'fixed inset-0 z-55 bg-black/20',
    positioner: 'fixed! inset-x-0! top-auto! bottom-0! transform-none!',
    popup:
      'max-h-[70dvh] w-full rounded-3xl rounded-b-none border-0 bg-btn-primary-inverse p-0 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_12px_#0000001a]',
    item: 'min-h-12 rounded-full px-5 py-3 text-base leading-6 data-highlighted:bg-transparent data-highlighted:text-btn-primary',
    iconSize: 24,
  },
}

/**
 * Figma: Select (6274:42782; state=default | hover | focus | open | invalid | disabled), Select / Content
 * (6274:42804) i Select / Item (6274:42803). Wymiary, tło i stany pola są jak w Input (44 px), żeby pola
 * formularza były równe (w Figmie lista jest niższa). Strzałka 16 px, przy otwartej liście w górę.
 * Klawiaturę i role (combobox, listbox, option) obsługuje Base UI.
 * - `options` to lista napisów; wartością jest wybrany napis;
 * - `value` '' oznacza brak wyboru (widać `placeholder`);
 * - `onChange` dostaje `{ target: { value } }`, jak przy Input, więc formularz traktuje listę tak samo;
 * - `id`, `className` i `aria-*` trafiają na przycisk otwierający listę;
 * - `variant` to `field` (domyślnie) albo `pill` (filtr listy na wąskim ekranie).
 */
function Select({
  options,
  placeholder,
  value,
  onChange,
  name,
  required,
  variant = 'field',
  className,
  ...triggerProps
}) {
  const styles = VARIANTS[variant]
  return (
    <SelectPrimitive.Root
      name={name}
      required={required}
      value={value || null}
      onValueChange={(next) => onChange?.({ target: { value: next ?? '' } })}
    >
      <SelectPrimitive.Trigger
        data-slot="select-trigger"
        className={cn(
          'group/select flex min-h-11 w-full items-center gap-2 rounded-[6px] border border-input bg-page py-2 pr-2 pl-3 text-left text-base text-foreground transition-[color,box-shadow] outline-none hover:border-input-hover focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring data-popup-open:border-ring data-popup-open:ring-2 data-popup-open:ring-ring data-disabled:pointer-events-none data-disabled:opacity-50 data-placeholder:text-muted-foreground aria-invalid:border-error-border aria-invalid:ring-3 aria-invalid:ring-error-ring',
          styles.trigger,
          className,
        )}
        {...triggerProps}
      >
        <SelectPrimitive.Value className="min-w-0 flex-1 truncate" placeholder={placeholder} />
        <Icon src={arrowDownIcon} size={styles.iconSize} className="group-data-popup-open/select:hidden" />
        <Icon
          src={arrowUpIcon}
          size={styles.iconSize}
          className="hidden group-data-popup-open/select:inline-block"
        />
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        {styles.backdrop && <SelectPrimitive.Backdrop className={styles.backdrop} />}
        {/* Lista otwiera się pod polem (bez `alignItemWithTrigger`, które nakłada ją na pole); z-60: nad
            przypiętym nagłówkiem strony (z-50). */}
        <SelectPrimitive.Positioner
          alignItemWithTrigger={false}
          side="bottom"
          sideOffset={4}
          className={cn('z-60 outline-none', styles.positioner)}
        >
          <SelectPrimitive.Popup
            className={cn(
              'max-h-(--available-height) w-(--anchor-width) overflow-y-auto rounded-2xl border border-border bg-popover p-2 text-popover-foreground shadow-[0_8px_12px_#0000001a] outline-none',
              styles.popup,
            )}
          >
            <SelectPrimitive.List className="flex flex-col gap-0.5">
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option}
                  value={option}
                  className={cn(
                    'flex min-h-8 cursor-default items-center gap-2 rounded-[6px] py-1.5 pr-2 pl-3 text-sm leading-5 outline-none select-none data-highlighted:bg-muted aria-selected:font-medium',
                    styles.item,
                  )}
                >
                  <SelectPrimitive.ItemText className="min-w-0 flex-1">{option}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator className="flex text-brand">
                    <Icon src={checkIcon} size={20} />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
}

export { Select }
