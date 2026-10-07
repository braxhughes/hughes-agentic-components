import * as React from "react"
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn, focusRing } from "@/lib/utils"

// Figma: Switch. On -> checked. Label -> children. Thumb travel uses the fast duration
// and the standard ease of the active Motion mode.
type SwitchProps = SwitchPrimitive.Root.Props & { children?: React.ReactNode }

function Switch({ className, children, ...props }: SwitchProps) {
  const control = (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "relative inline-flex h-[22px] w-[38px] shrink-0 items-center rounded-full border-(length:--border-hairline) border-input bg-muted px-brax-half",
        "transition-colors duration-(--duration-fast) ease-standard",
        "data-checked:border-transparent data-checked:bg-accent data-disabled:cursor-not-allowed",
        focusRing,
        !children && className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="block size-4 rounded-full bg-card shadow-brax-raised transition-transform duration-(--duration-fast) ease-standard data-checked:translate-x-4"
      />
    </SwitchPrimitive.Root>
  )
  if (!children) return control
  return (
    <label
      data-slot="switch-label"
      className={cn(
        "inline-flex items-center gap-brax-2 text-foreground type-body-small has-data-disabled:cursor-not-allowed has-data-disabled:opacity-(--opacity-disabled)",
        className
      )}
    >
      {control}
      {children}
    </label>
  )
}

export { Switch, type SwitchProps }
