import * as React from "react"

import { cn } from "@/lib/utils"

// Figma: Meter. TE-style segments for levels like quota or load (0-10). Full = warning.
type MeterProps = Omit<React.ComponentProps<"div">, "children"> & {
  level: number
  label?: React.ReactNode
  segments?: number
  showValue?: boolean
}

function Meter({ level, label, segments = 10, showValue = true, className, ...props }: MeterProps) {
  const clamped = Math.max(0, Math.min(segments, Math.round(level)))
  const full = clamped === segments
  const pct = Math.round((clamped / segments) * 100)
  return (
    <div
      data-slot="meter"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={segments}
      aria-valuenow={clamped}
      aria-valuetext={`${pct}%`}
      aria-label={typeof label === "string" ? label : undefined}
      className={cn("inline-flex items-center gap-brax-2", className)}
      {...props}
    >
      {label && <span className="text-muted-foreground type-label-mono">{label}</span>}
      <span className="flex gap-brax-half">
        {Array.from({ length: segments }, (_, i) => (
          <span
            key={i}
            className={cn("h-3.5 w-1.5 rounded-xs", i < clamped ? (full ? "bg-warning" : "bg-accent") : "bg-muted")}
          />
        ))}
      </span>
      {showValue && <span className="text-foreground type-label-mono">{pct}%</span>}
    </div>
  )
}

export { Meter, type MeterProps }
