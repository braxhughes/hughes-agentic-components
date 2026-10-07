import { Select as SelectPrimitive } from "@base-ui/react/select"
import { Check, ChevronDown } from "lucide-react"

import { cn, popupMotion } from "@/lib/utils"
import { fieldControl } from "@/components/ui/field"

// Figma: Select. <Field label="Worker model"><Select ...><SelectTrigger /><SelectContent>...</SelectContent></Select></Field>
const Select = SelectPrimitive.Root

function SelectTrigger({ className, placeholder, children, ...props }: SelectPrimitive.Trigger.Props & { placeholder?: string }) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        fieldControl,
        "flex items-center justify-between gap-brax-2 text-left data-popup-open:outline-(length:--border-focus) data-popup-open:-outline-offset-1 data-popup-open:outline-ring data-popup-open:outline-solid",
        className
      )}
      {...props}
    >
      {children ?? <SelectPrimitive.Value className="truncate data-placeholder:text-muted-foreground" placeholder={placeholder} />}
      <SelectPrimitive.Icon className="flex shrink-0 text-muted-foreground [&_svg]:size-(--icon-md)">
        <ChevronDown aria-hidden />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({ className, children, sideOffset = 4, ...props }: SelectPrimitive.Popup.Props & { sideOffset?: number }) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner sideOffset={sideOffset} alignItemWithTrigger={false} className="z-50 outline-none">
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={cn(
            "flex max-h-(--available-height) min-w-(--anchor-width) flex-col gap-brax-half overflow-y-auto rounded-container border-(length:--border-hairline) border-border bg-popover p-brax-1 text-popover-foreground shadow-brax-overlay outline-none",
            popupMotion,
            className
          )}
          {...props}
        >
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "flex cursor-default items-center gap-brax-2 rounded-control p-brax-2 text-foreground outline-none select-none type-body-small",
        "data-highlighted:bg-muted data-disabled:pointer-events-none data-disabled:opacity-(--opacity-disabled)",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex-1 truncate">{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="flex shrink-0 [&_svg]:size-(--icon-md)">
        <Check aria-hidden />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectGroup(props: SelectPrimitive.Group.Props) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}

function SelectLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
  return <SelectPrimitive.GroupLabel className={cn("p-brax-2 text-muted-foreground type-label-mono", className)} {...props} />
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return <SelectPrimitive.Separator className={cn("my-brax-1 h-(--border-hairline) bg-border", className)} {...props} />
}

export { Select, SelectTrigger, SelectContent, SelectItem, SelectGroup, SelectLabel, SelectSeparator }
