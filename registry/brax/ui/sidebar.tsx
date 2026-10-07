import * as React from "react"
import { useRender } from "@base-ui/react/use-render"
import { mergeProps } from "@base-ui/react/merge-props"

import { cn, focusRing } from "@/lib/utils"

// Figma: Sidebar Item. A light sidebar: Sidebar > SidebarGroup > SidebarMenu > SidebarMenuButton.
function Sidebar({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav data-slot="sidebar" className={cn("flex h-full w-60 flex-col gap-brax-5 bg-background p-brax-3", className)} {...props} />
}

function SidebarGroup({ label, className, children, ...props }: React.ComponentProps<"div"> & { label?: React.ReactNode }) {
  return (
    <div data-slot="sidebar-group" className={cn("flex flex-col gap-brax-1", className)} {...props}>
      {label && <div className="px-brax-2 py-brax-1 text-muted-foreground type-label-mono">{label}</div>}
      {children}
    </div>
  )
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="sidebar-menu" className={cn("flex flex-col gap-brax-half", className)} {...props} />
}

type SidebarMenuButtonProps = useRender.ComponentProps<"button"> & {
  isActive?: boolean
  icon?: React.ReactNode
  count?: React.ReactNode
}

/** Renders a <button>; pass render={<a href="..." />} (or your router's Link) for navigation. */
function SidebarMenuButton({ isActive, icon, count, className, children, render, ...props }: SidebarMenuButtonProps) {
  const content = (
    <>
      {isActive && <span aria-hidden className="absolute left-0 h-4 w-[3px] rounded-xs bg-accent" />}
      {icon}
      <span className="min-w-0 flex-1 truncate text-left">{children}</span>
      {count !== undefined && <span className="text-muted-foreground type-label-mono">{count}</span>}
    </>
  )
  const element = useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">(
      {
        "aria-current": isActive ? "page" : undefined,
        className: cn(
          "relative flex w-full items-center gap-brax-2 rounded-control-lg p-brax-2 text-muted-foreground type-label-base",
          "[&_svg]:size-(--icon-md) [&_svg]:shrink-0",
          "transition-colors duration-(--duration-fast) ease-standard hover:bg-muted",
          isActive && "bg-secondary text-foreground hover:bg-secondary",
          focusRing,
          className
        ),
        children: content,
      },
      props
    ),
  })
  return (
    <li data-slot="sidebar-menu-item" data-active={isActive || undefined} className="list-none">
      {element}
    </li>
  )
}

export { Sidebar, SidebarGroup, SidebarMenu, SidebarMenuButton, type SidebarMenuButtonProps }
