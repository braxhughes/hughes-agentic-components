import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { Command as CommandPrimitive } from "cmdk"
import { Search } from "lucide-react"

import { cn, scrim } from "@/lib/utils"
import { Kbd } from "@/components/ui/kbd"

// Figma: Command Palette. Filtering and keyboard navigation come from cmdk; the dialog from Base UI.
// <CommandDialog open={open} onOpenChange={setOpen}><CommandInput /><CommandList><CommandGroup heading="Tasks">...</CommandGroup></CommandList></CommandDialog>
function Command({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>) {
  return <CommandPrimitive data-slot="command" className={cn("flex size-full flex-col overflow-hidden text-popover-foreground", className)} {...props} />
}

type CommandDialogProps = DialogPrimitive.Root.Props & {
  title?: string
  footer?: React.ReactNode
  className?: string
  children: React.ReactNode
}

function CommandDialog({ title = "Command palette", footer, className, children, ...props }: CommandDialogProps) {
  return (
    <DialogPrimitive.Root {...props}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className={scrim} />
        <DialogPrimitive.Popup
          data-slot="command-dialog"
          className={cn(
            "fixed top-[15vh] left-1/2 z-50 w-[560px] max-w-[calc(100vw-2*var(--space-5))] -translate-x-1/2 overflow-hidden",
            "rounded-container-xl border-(length:--border-hairline) border-border bg-popover shadow-brax-overlay outline-none",
            "transition-[transform,opacity] duration-(--duration-fast) ease-standard data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
            className
          )}
        >
          <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
          <Command>
            {children}
            {footer !== null && (
              <div className="flex items-center gap-brax-2 bg-muted px-brax-4 py-brax-2 text-muted-foreground type-label-mono">
                {footer ?? (
                  <>
                    <Kbd>↑↓</Kbd>Navigate<Kbd>↵</Kbd>Run
                  </>
                )}
              </div>
            )}
          </Command>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

function CommandInput({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div className="flex items-center gap-brax-3 border-b-(length:--border-hairline) border-border px-brax-4 py-brax-3">
      <Search aria-hidden className="size-(--icon-lg) shrink-0 text-muted-foreground" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn("flex-1 bg-transparent text-foreground outline-none type-body-base placeholder:text-muted-foreground", className)}
        {...props}
      />
      <Kbd>esc</Kbd>
    </div>
  )
}

function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return <CommandPrimitive.List data-slot="command-list" className={cn("max-h-80 overflow-y-auto p-brax-2", className)} {...props} />
}

function CommandEmpty({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return <CommandPrimitive.Empty className={cn("p-brax-4 text-center text-muted-foreground type-body-small", className)} {...props} />
}

function CommandGroup({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "flex flex-col gap-brax-half [&_[cmdk-group-heading]]:p-brax-2 [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:type-label-mono",
        className
      )}
      {...props}
    />
  )
}

function CommandItem({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "flex cursor-default items-center gap-brax-2 rounded-control p-brax-2 text-foreground outline-none select-none type-body-small",
        "[&_svg]:size-(--icon-md) [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
        "data-[selected=true]:bg-muted data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-(--opacity-disabled)",
        className
      )}
      {...props}
    />
  )
}

function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("ml-auto text-muted-foreground type-code-base", className)} {...props} />
}

function CommandSeparator({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return <CommandPrimitive.Separator className={cn("my-brax-1 h-(--border-hairline) bg-border", className)} {...props} />
}

export { Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, CommandSeparator }
