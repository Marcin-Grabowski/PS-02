import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/utils"

/**
 * Figma: Input (state=default | filled | invalid | disabled). 44 px wysokości (min-h-11; w Figmie 42 px),
 * tło color/bg/background, ramka component/input/border. „Filled” to pole bez placeholdera
 * (`not-placeholder-shown`), więc pole musi mieć placeholder. Focus (ring teal) jak w przycisku
 * i checkboxie, bo Figma nie ma wariantu focus. Stan invalid włącza się przez `aria-invalid`.
 */
function Input({
  className,
  type,
  ...props
}) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "min-h-11 w-full min-w-0 rounded-[6px] border border-input bg-page px-3 py-2 text-base text-foreground transition-[color,box-shadow] outline-none placeholder:text-muted-foreground hover:border-input-hover not-placeholder-shown:border-input-hover focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-error-border aria-invalid:ring-3 aria-invalid:ring-error-ring",
        className
      )}
      {...props}
    />
  )
}

export { Input }
