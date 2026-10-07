import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn, focusRing } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { StatusBadge, type TaskState } from "@/components/status-badge"

// Figma: Decision Card. What is being asked, the evidence (mono), options with one
// recommendation, and the actions. Not for tool noise.
type DecisionOption = { label: React.ReactNode; detail?: React.ReactNode }

type DecisionCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  what?: React.ReactNode
  state?: TaskState
  meta?: React.ReactNode
  evidence?: React.ReactNode[]
  options?: DecisionOption[]
  /** Index of the recommended option; it is pre-selected and labelled. */
  recommended?: number
  confirmLabel?: string
  dismissLabel?: string
  onConfirm?: (optionIndex: number) => void
  onDismiss?: () => void
}

function DecisionCard({
  title,
  what,
  state = "needs-you",
  meta,
  evidence,
  options = [],
  recommended = 0,
  confirmLabel = "Confirm",
  dismissLabel = "Not now",
  onConfirm,
  onDismiss,
  className,
  ...props
}: DecisionCardProps) {
  const [choice, setChoice] = React.useState<number>(recommended)
  return (
    <div
      data-slot="decision-card"
      className={cn("flex flex-col gap-brax-4 rounded-container-lg border-(length:--border-hairline) border-border bg-card p-brax-5", className)}
      {...props}
    >
      <div className="flex items-center gap-brax-2">
        <StatusBadge state={state} />
        {meta && <span className="text-muted-foreground type-label-mono">{meta}</span>}
      </div>
      <h3 className="text-foreground type-heading-h3">{title}</h3>
      {what && <p className="text-muted-foreground type-body-small">{what}</p>}
      {evidence && evidence.length > 0 && (
        <div className="flex flex-col gap-brax-1 rounded-container bg-muted p-brax-3">
          <span className="text-muted-foreground type-label-mono">Evidence</span>
          {evidence.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap text-foreground type-code-base">
              {line}
            </div>
          ))}
        </div>
      )}
      {options.length > 0 && (
        <RadioGroupPrimitive
          value={String(choice)}
          onValueChange={(v) => setChoice(Number(v))}
          className="flex flex-col gap-brax-2"
        >
          {options.map((o, i) => (
            <label
              key={i}
              className={cn(
                "flex cursor-default items-start gap-brax-3 rounded-control-lg border-(length:--border-hairline) border-border p-brax-3",
                "transition-colors duration-(--duration-fast) ease-standard hover:bg-muted",
                "has-data-checked:border-(length:--border-strong) has-data-checked:border-ring has-data-checked:bg-secondary"
              )}
            >
              <RadioPrimitive.Root
                value={String(i)}
                className={cn(
                  "mt-brax-half flex size-4 shrink-0 items-center justify-center rounded-full border-(length:--border-strong) border-input bg-card",
                  "data-checked:border-accent data-checked:bg-accent",
                  focusRing
                )}
              />
              <span className="flex min-w-0 flex-col gap-brax-half">
                <span className="flex items-center gap-brax-2 text-foreground type-body-strong">
                  {o.label}
                  {i === recommended && <span className="text-muted-foreground type-label-mono">Recommended</span>}
                </span>
                {o.detail && <span className="text-muted-foreground type-body-small">{o.detail}</span>}
              </span>
            </label>
          ))}
        </RadioGroupPrimitive>
      )}
      <div className="flex justify-end gap-brax-2">
        <Button variant="ghost" onClick={onDismiss}>
          {dismissLabel}
        </Button>
        <Button variant="accent" onClick={() => onConfirm?.(choice)}>
          {confirmLabel}
        </Button>
      </div>
    </div>
  )
}

export { DecisionCard, type DecisionCardProps, type DecisionOption }
