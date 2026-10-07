import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"

import { cn, focusRing } from "@/lib/utils"

// Figma: Tabs + Tab. The accent indicator slides between tabs (fast duration, standard ease).
function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col gap-brax-4", className)} {...props} />
}

function TabsList({ className, children, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn("relative flex items-end gap-brax-1 border-b-(length:--border-hairline) border-border", className)}
      {...props}
    >
      {children}
      <TabsPrimitive.Indicator
        className={cn(
          "absolute bottom-[-1px] left-(--active-tab-left) h-(--border-focus) w-(--active-tab-width) bg-accent",
          "transition-[left,width] duration-(--duration-fast) ease-standard"
        )}
      />
    </TabsPrimitive.List>
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "mb-brax-half rounded-control px-brax-3 py-brax-2 whitespace-nowrap text-muted-foreground select-none type-label-base",
        "transition-colors duration-(--duration-fast) ease-standard hover:bg-muted hover:text-foreground data-active:text-foreground data-active:hover:bg-transparent",
        "data-disabled:pointer-events-none data-disabled:opacity-(--opacity-disabled)",
        focusRing,
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel data-slot="tabs-content" className={cn("outline-none", className)} {...props} />
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
