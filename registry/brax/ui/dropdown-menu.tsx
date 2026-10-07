import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"

import { cn, popupMotion } from "@/lib/utils"

// Figma: Menu + Menu Item. Destructive items go last, after a separator.
const DropdownMenu = MenuPrimitive.Root

function DropdownMenuTrigger(props: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent({
  className,
  sideOffset = 4,
  align = "start",
  side,
  ...props
}: MenuPrimitive.Popup.Props & Pick<MenuPrimitive.Positioner.Props, "sideOffset" | "align" | "side">) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner sideOffset={sideOffset} align={align} side={side} className="z-50 outline-none">
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(
            "flex min-w-56 flex-col gap-brax-half rounded-container border-(length:--border-hairline) border-border bg-popover p-brax-1 text-popover-foreground shadow-brax-overlay outline-none",
            popupMotion,
            className
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

type DropdownMenuItemProps = MenuPrimitive.Item.Props & { variant?: "default" | "destructive" }

function DropdownMenuItem({ className, variant = "default", ...props }: DropdownMenuItemProps) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-variant={variant}
      className={cn(
        "flex cursor-default items-center gap-brax-2 rounded-control p-brax-2 text-foreground outline-none select-none type-body-small",
        "[&_svg]:size-(--icon-md) [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
        "data-highlighted:bg-muted data-disabled:pointer-events-none data-disabled:opacity-(--opacity-disabled)",
        "data-[variant=destructive]:text-destructive-text data-[variant=destructive]:[&_svg]:text-destructive-text",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="dropdown-menu-shortcut" className={cn("ml-auto text-muted-foreground type-code-base", className)} {...props} />
}

function DropdownMenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return <MenuPrimitive.Separator data-slot="dropdown-menu-separator" className={cn("my-brax-half h-(--border-hairline) bg-border", className)} {...props} />
}

function DropdownMenuGroup(props: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
}

function DropdownMenuLabel({ className, ...props }: MenuPrimitive.GroupLabel.Props) {
  return <MenuPrimitive.GroupLabel data-slot="dropdown-menu-label" className={cn("p-brax-2 text-muted-foreground type-label-mono", className)} {...props} />
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuLabel,
}
