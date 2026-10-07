import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react"

import { cn } from "@/lib/utils"

// Figma: Alert. Inline and persistent (unlike Toast). Error is the Blocked state:
// say what happened and what to do, with one action. Text stays foreground;
// the tone shows on the icon, the left bar and the tint.
const alertVariants = cva(
  "flex items-start gap-brax-3 rounded-container border-l-(length:--border-focus) px-brax-4 py-brax-3 text-foreground",
  {
    variants: {
      tone: {
        info: "border-info bg-info-subtle [&>svg]:text-info",
        success: "border-success bg-success-subtle [&>svg]:text-success",
        warning: "border-warning bg-warning-subtle [&>svg]:text-warning",
        error: "border-destructive bg-destructive-subtle [&>svg]:text-destructive",
      },
    },
    defaultVariants: { tone: "info" },
  }
)

const icons = { info: Info, success: CircleCheck, warning: TriangleAlert, error: CircleAlert }

type AlertProps = Omit<React.ComponentProps<"div">, "title"> &
  VariantProps<typeof alertVariants> & {
    title?: React.ReactNode
    action?: React.ReactNode
  }

function Alert({ tone, title, action, className, children, ...props }: AlertProps) {
  const Icon = icons[tone ?? "info"]
  return (
    <div
      data-slot="alert"
      data-tone={tone ?? "info"}
      role={tone === "error" || tone === "warning" ? "alert" : "status"}
      className={cn(alertVariants({ tone }), className)}
      {...props}
    >
      <Icon aria-hidden className="size-(--icon-lg) shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-brax-half">
        {title && <div className="type-body-strong">{title}</div>}
        {children && <div className="type-body-small">{children}</div>}
      </div>
      {action && <div className="shrink-0 self-center">{action}</div>}
    </div>
  )
}

export { Alert, alertVariants, type AlertProps }
