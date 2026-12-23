import { Select as SelectPrimitive } from '@base-ui/react/select'
import { Icon } from '@/components/ui/icon.jsx'
import checkIcon from '@/assets/icons/check-20.svg'
import arrowDownIcon from '@/assets/icons/keyboard-arrow-down.svg'
import arrowUpIcon from '@/assets/icons/keyboard-arrow-up.svg'
import { cn } from '@/lib/utils'

// `pill` is Figma: Tabs type=mobile (7045:134548 closed, 7045:134547 open): a 48 px pill in magenta/100 (field) and
// magenta/50 (list), 24 px arrow, the list pinned to the bottom of the screen with a 24 px top radius, a shadow and 48
// px items (hover: text and icon in primary, Tabs / Item type=option). `field` is a form field.
const VARIANTS = {
  field: { trigger: '', backdrop: '', positioner: '', popup: '', item: '', iconSize: 16 },
  pill: {
    trigger:
      'h-12 rounded-full border-transparent bg-icon-brand-bg px-5 py-3 text-btn-primary-inverse-text hover:border-transparent hover:bg-icon-brand-bg data-popup-open:border-transparent data-popup-open:ring-0',
    // The list is pinned to the bottom of the screen (not to the field): `!` overrides the position Base UI writes
    // into style. Page dimming under the open list: 20% black.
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
 * (6274:42804) and Select / Item (6274:42803). Field size, background and states are as in Input (44 px), so that
 * form fields are equal (the select is shorter in Figma). 16 px arrow, pointing up when the list is open. Base UI
 * handles the keyboard and roles (combobox, listbox, option).
 * - `options` is a list of strings; the value is the selected string;
 * - `value` '' means nothing selected (`placeholder` shows);
 * - `onChange` receives `{ target: { value } }`, as with Input, so the form treats the select the same way;
 * - `id`, `className` and `aria-*` go to the button that opens the list;
 * - `variant` is `field` (default) or `pill` (list filter on a narrow screen).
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
        {/* The list opens below the field (without `alignItemWithTrigger`, which puts it over the field); z-60:
            above the pinned page header (z-50). */}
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
