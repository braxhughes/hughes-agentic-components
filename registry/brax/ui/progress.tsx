import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

// Figma: Progress Bar. Real values only. Accent while running, success at 100%.
type ProgressProps = ProgressPrimitive.Root.Props & { label?: React.ReactNode; showValue?: boolean }

function Progress({ label, showValue = true, className, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive.Root data-slot="progress" className={cn("group/progress flex w-full flex-col gap-brax-2", className)} {...props}>
      {(label || showValue) && (
        <div className="flex items-center justify-between">
          {label && <ProgressPrimitive.Label className="text-muted-foreground type-label-mono">{label}</ProgressPrimitive.Label>}
          {showValue && <ProgressPrimitive.Value className="ml-auto text-foreground type-label-mono" />}
        </div>
      )}
      <ProgressPrimitive.Track className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <ProgressPrimitive.Indicator
          className={cn(
            "block h-full rounded-full bg-accent transition-[width] duration-(--duration-base) ease-standard",
            "group-data-complete/progress:bg-success"
          )}
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  )
}

export { Progress, type ProgressProps }
