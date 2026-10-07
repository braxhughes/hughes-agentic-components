import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { X } from "lucide-react"

import { cn, focusRing, scrim } from "@/lib/utils"

// Figma: Sheet. Side panel for inspection (terminals, worktrees, logs).
// <Sheet trigger={<Button>Inspect</Button>}><SheetContent title="Inspect">...</SheetContent></Sheet>
type SheetSide = "right" | "left"
const SideContext = React.createContext<SheetSide>("right")

type SheetProps = Omit<DialogPrimitive.Root.Props, "children"> & { side?: SheetSide; trigger?: React.ReactElement; children?: React.ReactNode }

function Sheet({ side = "right", trigger, children, ...props }: SheetProps) {
  return (
    <SideContext.Provider value={side}>
      <DialogPrimitive.Root {...props}>
        {trigger && <DialogPrimitive.Trigger render={trigger} />}
        {children}
      </DialogPrimitive.Root>
    </SideContext.Provider>
  )
}

const SheetTrigger = DialogPrimitive.Trigger
const SheetClose = DialogPrimitive.Close

type SheetContentProps = DialogPrimitive.Popup.Props & { title?: React.ReactNode; description?: React.ReactNode }

function SheetContent({ title, description, className, children, ...props }: SheetContentProps) {
  const side = React.useContext(SideContext)
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className={scrim} />
      <DialogPrimitive.Popup
        data-slot="sheet"
        data-side={side}
        className={cn(
          "fixed inset-y-0 z-50 flex w-[400px] max-w-full flex-col gap-brax-4 border-border bg-popover p-brax-5 text-popover-foreground shadow-brax-overlay outline-none",
          side === "right" ? "right-0 border-l-(length:--border-hairline)" : "left-0 border-r-(length:--border-hairline)",
          "transition-transform duration-(--duration-base) ease-standard",
          side === "right" ? "data-starting-style:translate-x-full data-ending-style:translate-x-full" : "data-starting-style:-translate-x-full data-ending-style:-translate-x-full",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-brax-2">
          {title && <DialogPrimitive.Title className="flex-1 text-foreground type-heading-h3">{title}</DialogPrimitive.Title>}
          <DialogPrimitive.Close
            aria-label="Close"
            className={cn("ml-auto flex rounded-control text-muted-foreground hover:text-foreground [&_svg]:size-(--icon-md)", focusRing)}
          >
            <X aria-hidden />
          </DialogPrimitive.Close>
        </div>
        {description && <DialogPrimitive.Description className="text-muted-foreground type-body-small">{description}</DialogPrimitive.Description>}
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  )
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, type SheetProps }
