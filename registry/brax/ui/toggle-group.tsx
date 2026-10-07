import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn, focusRing } from "@/lib/utils"

// Figma: Segmented Control. Selected -> value. Single selection by default (type="single").
type ToggleGroupProps = Omit<ToggleGroupPrimitive.Props, "value" | "defaultValue" | "onValueChange" | "multiple"> & {
  type?: "single" | "multiple"
  value?: string | string[]
  defaultValue?: string | string[]
  onValueChange?: (value: string | string[]) => void
}

const toArray = (v?: string | string[]) => (v === undefined ? undefined : Array.isArray(v) ? v : [v])

function ToggleGroup({ type = "single", value, defaultValue, onValueChange, className, ...props }: ToggleGroupProps) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      multiple={type === "multiple"}
      value={toArray(value)}
      defaultValue={toArray(defaultValue)}
      onValueChange={(next) => onValueChange?.(type === "multiple" ? next : (next[0] ?? ""))}
      className={cn("inline-flex w-fit items-center gap-brax-half rounded-control-lg bg-muted p-brax-half", className)}
      {...props}
    />
  )
}

function ToggleGroupItem({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      className={cn(
        "inline-flex items-center gap-brax-1 rounded-control px-brax-3 py-brax-1 whitespace-nowrap text-muted-foreground select-none type-label-small [&_svg]:size-(--icon-sm) [&_svg]:shrink-0",
        "transition-[background-color,color,box-shadow] duration-(--duration-fast) ease-standard hover:text-foreground",
        "data-pressed:bg-card data-pressed:text-foreground data-pressed:shadow-brax-subtle",
        "data-disabled:pointer-events-none data-disabled:opacity-(--opacity-disabled)",
        focusRing,
        className
      )}
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem, type ToggleGroupProps }
