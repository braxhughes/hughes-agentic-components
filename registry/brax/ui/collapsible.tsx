import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import { ChevronRight } from "lucide-react"

import { cn, focusRing } from "@/lib/utils"

// Figma: Disclosure. State -> open. Use it to keep detail (events, worktrees, logs) hidden by default.
type CollapsibleProps = CollapsiblePrimitive.Root.Props & {
  title: React.ReactNode
  meta?: React.ReactNode
}

function Collapsible({ title, meta, className, children, ...props }: CollapsibleProps) {
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      className={cn("overflow-hidden rounded-container border-(length:--border-hairline) border-border bg-card", className)}
      {...props}
    >
      <CollapsiblePrimitive.Trigger
        className={cn(
          "group/trigger flex w-full items-center gap-brax-2 px-brax-4 py-brax-3 text-left",
          "focus-visible:outline-offset-[-2px]",
          focusRing
        )}
      >
        <ChevronRight
          aria-hidden
          className="size-(--icon-md) shrink-0 text-muted-foreground transition-transform duration-(--duration-fast) ease-standard group-data-panel-open/trigger:rotate-90"
        />
        <span className="flex-1 text-foreground type-body-strong">{title}</span>
        {meta && <span className="text-muted-foreground type-label-mono">{meta}</span>}
      </CollapsiblePrimitive.Trigger>
      <CollapsiblePrimitive.Panel
        className={cn(
          "h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-(--duration-base) ease-standard data-starting-style:h-0 data-ending-style:h-0"
        )}
      >
        <div className="flex flex-col gap-brax-1 border-t-(length:--border-hairline) border-border bg-muted px-brax-4 py-brax-3 text-foreground type-code-base">
          {children}
        </div>
      </CollapsiblePrimitive.Panel>
    </CollapsiblePrimitive.Root>
  )
}

export { Collapsible, type CollapsibleProps }
