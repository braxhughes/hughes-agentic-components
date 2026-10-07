import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn, focusRing } from "@/lib/utils"

// Figma: Slider. Mono label on the left, current value on the right, accent fill.
type SliderProps = SliderPrimitive.Root.Props & { label?: React.ReactNode; showValue?: boolean }

function Slider({ label, showValue = true, className, ...props }: SliderProps) {
  return (
    <SliderPrimitive.Root data-slot="slider" className={cn("flex w-full flex-col gap-brax-2", className)} {...props}>
      {(label || showValue) && (
        <div className="flex items-center justify-between">
          {label && <SliderPrimitive.Label className="text-muted-foreground type-label-mono">{label}</SliderPrimitive.Label>}
          {showValue && <SliderPrimitive.Value className="text-foreground type-label-mono" />}
        </div>
      )}
      <SliderPrimitive.Control className="flex h-5 w-full touch-none items-center select-none data-disabled:opacity-(--opacity-disabled)">
        <SliderPrimitive.Track className="relative h-1 w-full rounded-full bg-muted">
          <SliderPrimitive.Indicator className="rounded-full bg-accent" />
          <SliderPrimitive.Thumb
            className={cn(
              "size-[18px] rounded-full border-(length:--border-hairline) border-input bg-card shadow-brax-raised",
              "transition-transform duration-(--duration-fast) ease-standard data-dragging:scale-(--press-scale)",
              focusRing,
              "has-focus-visible:outline-(length:--border-focus) has-focus-visible:outline-offset-2 has-focus-visible:outline-ring has-focus-visible:outline-solid"
            )}
          />
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider, type SliderProps }
