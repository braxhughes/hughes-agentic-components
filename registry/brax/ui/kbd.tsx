import * as React from "react"

import { cn } from "@/lib/utils"

// Figma: Kbd. Key -> children.
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex w-fit min-w-5 items-center justify-center rounded-control-sm border-(length:--border-hairline) border-input bg-card px-brax-1 py-brax-half text-foreground type-label-mono",
        className
      )}
      {...props}
    />
  )
}

export { Kbd }
