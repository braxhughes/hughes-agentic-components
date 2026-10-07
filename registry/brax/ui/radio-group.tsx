import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn, focusRing } from "@/lib/utils"

// Figma: Radio. <RadioGroup value="codex"><RadioGroupItem value="codex">Codex implements</RadioGroupItem></RadioGroup>
function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("flex flex-col gap-brax-3", className)} {...props} />
}

type RadioGroupItemProps = RadioPrimitive.Root.Props & { children?: React.ReactNode }

function RadioGroupItem({ className, children, ...props }: RadioGroupItemProps) {
  const control = (
    <RadioPrimitive.Root
      data-slot="radio"
      className={cn(
        "flex size-[18px] shrink-0 items-center justify-center rounded-full border-(length:--border-strong) border-input bg-card",
        "transition-colors duration-(--duration-fast) ease-standard data-checked:border-primary data-checked:bg-primary data-disabled:cursor-not-allowed",
        focusRing,
        !children && className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator className="size-1.5 rounded-full bg-primary-foreground" />
    </RadioPrimitive.Root>
  )
  if (!children) return control
  return (
    <label
      data-slot="radio-label"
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

export { RadioGroup, RadioGroupItem }
