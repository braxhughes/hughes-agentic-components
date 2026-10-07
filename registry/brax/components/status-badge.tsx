import * as React from "react"

import { cn } from "@/lib/utils"

// Figma: Status Badge. State -> state. The label always carries the meaning; the dot is a hint.
const STATES = {
  queued: { label: "Queued", dot: "hollow" },
  working: { label: "Working", dot: "bg-info" },
  checking: { label: "Checking", dot: "bg-info" },
  "in-review": { label: "In review", dot: "bg-accent" },
  "needs-you": { label: "Needs you", dot: "bg-warning" },
  done: { label: "Done", dot: "bg-success" },
  failed: { label: "Failed", dot: "bg-destructive" },
  cancelled: { label: "Cancelled", dot: "hollow" },
} as const

type TaskState = keyof typeof STATES

type StatusBadgeProps = Omit<React.ComponentProps<"span">, "children"> & {
  state: TaskState
  /** Override the label text (defaults to the state name). */
  label?: string
}

function StatusBadge({ state, label, className, ...props }: StatusBadgeProps) {
  const s = STATES[state]
  return (
    <span
      data-slot="status-badge"
      data-state={state}
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-brax-2 rounded-control-sm border-(length:--border-hairline) border-border bg-secondary px-brax-2 py-brax-1 whitespace-nowrap text-foreground type-label-mono",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          s.dot === "hollow" ? "border-(length:--border-strong) border-muted-foreground" : s.dot
        )}
      />
      {label ?? s.label}
    </span>
  )
}

export { StatusBadge, type StatusBadgeProps, type TaskState }
