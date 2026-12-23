import * as React from "react"
import { cn } from "@/lib/utils"

/** Figma: Textarea (min. 96 px, otherwise like Input). Grows with its content (`field-sizing-content`). */
function Textarea({
  className,
  ...props
}) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "block field-sizing-content min-h-24 w-full rounded-[6px] border border-input bg-page px-3 py-2 text-base text-foreground transition-[color,box-shadow] outline-none placeholder:text-muted-foreground hover:border-input-hover not-placeholder-shown:border-input-hover focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-error-border aria-invalid:ring-3 aria-invalid:ring-error-ring",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
