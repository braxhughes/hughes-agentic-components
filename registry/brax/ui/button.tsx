import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn, disabledLook, focusRing, pressable } from "@/lib/utils"

// Figma: Button (md), Button · Small (sm), Icon Button (icon).
// Style -> variant. State is runtime (hover, active, focus-visible, disabled).
const buttonVariants = cva(
  [
    "group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap select-none",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    focusRing,
    pressable,
    disabledLook,
  ],
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:opacity-(--opacity-hover)",
        accent: "bg-accent text-accent-foreground hover:opacity-(--opacity-hover)",
        secondary: "bg-secondary text-secondary-foreground hover:opacity-(--opacity-hover)",
        outline: "border-(length:--border-hairline) border-border bg-transparent text-foreground hover:bg-muted",
        ghost: "bg-transparent text-foreground hover:bg-muted",
        destructive: "bg-destructive text-primary-foreground hover:opacity-(--opacity-hover)",
      },
      size: {
        md: "gap-brax-2 rounded-control-lg px-brax-4 py-brax-3 type-label-base [&_svg]:size-(--icon-md)",
        sm: "gap-brax-1 rounded-control px-brax-3 py-brax-2 type-label-small [&_svg]:size-(--icon-sm)",
        icon: "rounded-control-lg p-brax-2 [&_svg]:size-(--icon-md)",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
)

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    /** Leading icon (Figma: Show icon + Icon). */
    icon?: React.ReactNode
  }

function Button({ className, variant, size, icon, children, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant ?? "primary"}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {icon}
      {children}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants, type ButtonProps }
