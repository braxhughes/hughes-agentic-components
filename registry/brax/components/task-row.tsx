import * as React from "react"

import { cn, focusRing } from "@/lib/utils"
import { StatusBadge, type TaskState } from "@/components/status-badge"

// Figma: Task Row. Title (Body/Strong), meta line in mono, status badge on the right.
// Pass onClick (or render it inside a link) to make it interactive.
type TaskRowProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  meta?: React.ReactNode
  state: TaskState
  selected?: boolean
}

function TaskRow({ title, meta, state, selected, className, onClick, ...props }: TaskRowProps) {
  const interactive = Boolean(onClick)
  return (
    <div
      data-slot="task-row"
      data-selected={selected || undefined}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-pressed={interactive ? Boolean(selected) : undefined}
      onClick={onClick}
      onKeyDown={interactive ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), e.currentTarget.click()) : undefined}
      className={cn(
        "flex items-center gap-brax-4 rounded-container border-(length:--border-hairline) border-border bg-card px-brax-4 py-brax-3",
        "transition-colors duration-(--duration-fast) ease-standard",
        interactive && "cursor-default hover:bg-muted",
        selected && "border-(length:--border-strong) border-ring hover:bg-card",
        focusRing,
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-brax-1">
        <div className="truncate text-foreground type-body-strong">{title}</div>
        {meta && <div className="truncate text-muted-foreground type-code-base">{meta}</div>}
      </div>
      <StatusBadge state={state} />
    </div>
  )
}

export { TaskRow, type TaskRowProps }
