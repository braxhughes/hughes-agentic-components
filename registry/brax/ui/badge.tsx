import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Figma: Badge. Tone -> tone. Tinted tones keep foreground text and show the tone on a dot,
// because green, blue and amber are too light for small text in light mode.
const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-brax-1 rounded-full px-brax-2 py-brax-half whitespace-nowrap type-label-small",
  {
    variants: {
      tone: {
        neutral: "bg-secondary text-secondary-foreground",
        accent: "bg-accent text-accent-foreground",
        success: "bg-success-subtle text-foreground",
        warning: "bg-warning-subtle text-foreground",
        destructive: "bg-destructive-subtle text-foreground",
        info: "bg-info-subtle text-foreground",
        outline: "border-(length:--border-hairline) border-border text-foreground",
      },
    },
    defaultVariants: { tone: "neutral" },
  }
)

const dotColor = {
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
  info: "bg-info",
} as const

type BadgeProps = React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>

function Badge({ className, tone, children, ...props }: BadgeProps) {
  const dot = tone && tone in dotColor ? dotColor[tone as keyof typeof dotColor] : null
  return (
    <span data-slot="badge" data-tone={tone ?? "neutral"} className={cn(badgeVariants({ tone }), className)} {...props}>
      {dot && <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", dot)} />}
      {children}
    </span>
  )
}

export { Badge, badgeVariants, type BadgeProps }
