import * as React from "react"
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

// Figma: Tooltip. <Tooltip content="Copy SHA" shortcut="⌘⇧C"><Button .../></Tooltip>
// Put one <TooltipProvider> near the app root so neighbouring tooltips open instantly.
function TooltipProvider({ delay = 400, ...props }: TooltipPrimitive.Provider.Props) {
  return <TooltipPrimitive.Provider delay={delay} {...props} />
}

type TooltipProps = Omit<TooltipPrimitive.Root.Props, "children"> & {
  content: React.ReactNode
  shortcut?: React.ReactNode
  side?: TooltipPrimitive.Positioner.Props["side"]
  children: React.ReactElement
  className?: string
}

function Tooltip({ content, shortcut, side = "top", children, className, ...props }: TooltipProps) {
  return (
    <TooltipPrimitive.Root {...props}>
      <TooltipPrimitive.Trigger render={children} />
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Positioner side={side} sideOffset={6} className="z-50">
          <TooltipPrimitive.Popup
            data-slot="tooltip"
            className={cn(
              "flex items-center gap-brax-2 rounded-control bg-primary px-brax-2 py-brax-1 text-primary-foreground type-label-small",
              "origin-(--transform-origin) transition-[transform,opacity] duration-(--duration-fast) ease-standard data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:opacity-0 data-instant:transition-none",
              className
            )}
          >
            {content}
            {shortcut && <span className="text-muted-foreground type-label-mono">{shortcut}</span>}
          </TooltipPrimitive.Popup>
        </TooltipPrimitive.Positioner>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  )
}

export { Tooltip, TooltipProvider, type TooltipProps }
