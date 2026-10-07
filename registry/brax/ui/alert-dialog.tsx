import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"

import { cn, scrim } from "@/lib/utils"
import { Button } from "@/components/ui/button"

// Figma: Dialog. Only for irreversible or blocking decisions. Softest radius (container-xl).
// Shortcut form: <AlertDialog trigger={<Button>Merge</Button>} title="Merge into main?" description="..." confirm="Merge" onConfirm={merge} />
// Or compose the parts (AlertDialogRoot, AlertDialogContent, ...) yourself.
const AlertDialogRoot = AlertDialogPrimitive.Root
const AlertDialogTrigger = AlertDialogPrimitive.Trigger
const AlertDialogClose = AlertDialogPrimitive.Close

function AlertDialogContent({ className, children, ...props }: AlertDialogPrimitive.Popup.Props) {
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Backdrop className={scrim} />
      <AlertDialogPrimitive.Popup
        data-slot="alert-dialog"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 flex w-[440px] max-w-[calc(100vw-2*var(--space-5))] -translate-x-1/2 -translate-y-1/2 flex-col gap-brax-4",
          "rounded-container-xl border-(length:--border-hairline) border-border bg-popover p-brax-5 text-popover-foreground shadow-brax-overlay outline-none",
          "transition-[transform,opacity] duration-(--duration-base) ease-standard data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
          className
        )}
        {...props}
      >
        {children}
      </AlertDialogPrimitive.Popup>
    </AlertDialogPrimitive.Portal>
  )
}

function AlertDialogTitle({ className, ...props }: AlertDialogPrimitive.Title.Props) {
  return <AlertDialogPrimitive.Title className={cn("text-foreground type-heading-h3", className)} {...props} />
}

function AlertDialogDescription({ className, ...props }: AlertDialogPrimitive.Description.Props) {
  return <AlertDialogPrimitive.Description className={cn("text-muted-foreground type-body-small", className)} {...props} />
}

function AlertDialogActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex justify-end gap-brax-2", className)} {...props} />
}

type AlertDialogProps = AlertDialogPrimitive.Root.Props & {
  trigger?: React.ReactElement
  title: React.ReactNode
  description?: React.ReactNode
  confirm?: string
  cancel?: string
  /** Use "destructive" when confirming deletes or discards something. */
  tone?: "accent" | "destructive"
  onConfirm?: () => void
}

function AlertDialog({ trigger, title, description, confirm = "Confirm", cancel = "Cancel", tone = "accent", onConfirm, ...props }: AlertDialogProps) {
  return (
    <AlertDialogRoot {...props}>
      {trigger && <AlertDialogTrigger render={trigger} />}
      <AlertDialogContent>
        <AlertDialogTitle>{title}</AlertDialogTitle>
        {description && <AlertDialogDescription>{description}</AlertDialogDescription>}
        <AlertDialogActions>
          <AlertDialogClose render={<Button variant="ghost" />}>{cancel}</AlertDialogClose>
          <AlertDialogClose render={<Button variant={tone} />} onClick={onConfirm}>
            {confirm}
          </AlertDialogClose>
        </AlertDialogActions>
      </AlertDialogContent>
    </AlertDialogRoot>
  )
}

export {
  AlertDialog,
  AlertDialogRoot,
  AlertDialogTrigger,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogActions,
  type AlertDialogProps,
}
