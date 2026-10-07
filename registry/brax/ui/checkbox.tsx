import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { Check, Minus } from "lucide-react"

import { cn, focusRing } from "@/lib/utils"

// Figma: Checkbox. Checked = false | true | "indeterminate" (Mixed). Label -> children.
type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, "checked" | "defaultChecked"> & {
  checked?: boolean | "indeterminate"
  defaultChecked?: boolean
  children?: React.ReactNode
}

function Checkbox({ checked, className, children, ...props }: CheckboxProps) {
  const indeterminate = checked === "indeterminate"
  const box = (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      checked={indeterminate ? false : checked}
      indeterminate={indeterminate || props.indeterminate}
      className={cn(
        "peer flex size-[18px] shrink-0 items-center justify-center rounded-control-sm border-(length:--border-strong) border-input bg-card text-primary-foreground",
        "transition-colors duration-(--duration-fast) ease-standard",
        "data-checked:border-primary data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary",
        "data-disabled:cursor-not-allowed",
        focusRing,
        !children && className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex [&_svg]:size-(--icon-sm)" keepMounted={false}>
        {indeterminate || props.indeterminate ? <Minus aria-hidden strokeWidth={3} /> : <Check aria-hidden strokeWidth={3} />}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
  if (!children) return box
  return (
    <label
      data-slot="checkbox-label"
      className={cn(
        "inline-flex items-center gap-brax-2 text-foreground type-body-small has-data-disabled:cursor-not-allowed has-data-disabled:opacity-(--opacity-disabled)",
        className
      )}
    >
      {box}
      {children}
    </label>
  )
}

export { Checkbox, type CheckboxProps }
