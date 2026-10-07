import * as React from "react"

import { cn } from "@/lib/utils"

// Figma: Empty State. What is missing, why, and one action. The dashed hairline marks a placeholder area.
type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  action?: React.ReactNode
}

function EmptyState({ icon, title, action, className, children, ...props }: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        "flex flex-col items-center gap-brax-3 rounded-container-lg border-(length:--border-hairline) border-dashed border-border px-brax-6 py-brax-7 text-center",
        className
      )}
      {...props}
    >
      {icon && (
        <div className="flex size-12 items-center justify-center rounded-container bg-muted text-foreground [&_svg]:size-(--icon-xl)">{icon}</div>
      )}
      <h3 className="text-foreground type-heading-h3">{title}</h3>
      {children && <p className="max-w-[44ch] text-muted-foreground type-body-small">{children}</p>}
      {action}
    </div>
  )
}

export { EmptyState, type EmptyStateProps }
