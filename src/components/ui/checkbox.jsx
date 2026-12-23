import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "@/lib/utils"
import { Icon } from "@/components/ui/icon.jsx"
import checkIcon from "@/assets/icons/check-20.svg"

/**
 * Figma: Checkbox (type=checkbox; checked false | true; state default | focus | invalid | disabled). 20 px
 * control; when checked, the border and tick are in the brand color. `after:` enlarges the click area, and in a
 * form the whole row with the label is clickable. `aria-invalid` turns on the invalid state.
 */
function Checkbox({
  className,
  ...props
}) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-5 shrink-0 items-center justify-center rounded-[4px] border border-input bg-page transition-shadow outline-none after:absolute after:-inset-x-3 after:-inset-y-2 hover:border-input-hover focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-error-border aria-invalid:ring-2 aria-invalid:ring-error-ring data-checked:border-brand",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="absolute -inset-px grid place-content-center text-brand transition-none"
      >
        <Icon src={checkIcon} size={20} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
