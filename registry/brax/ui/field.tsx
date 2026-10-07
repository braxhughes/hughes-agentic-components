import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"

import { cn } from "@/lib/utils"

// Label + control + hint, used by Input, Textarea, Select and Slider (Figma: the Label text layer).
// Errors always get a text hint, never just a red border.
type FieldProps = Omit<FieldPrimitive.Root.Props, "children"> & {
  label?: React.ReactNode
  /** Helper text under the control. */
  description?: React.ReactNode
  /** Error text. Marks the field invalid when set. */
  error?: React.ReactNode
  children: React.ReactNode
}

function Field({ label, description, error, invalid, className, children, ...props }: FieldProps) {
  return (
    <FieldPrimitive.Root
      data-slot="field"
      invalid={invalid ?? Boolean(error)}
      className={cn("flex w-full flex-col gap-brax-2 data-disabled:opacity-(--opacity-muted)", className)}
      {...props}
    >
      {label && <FieldLabel>{label}</FieldLabel>}
      {children}
      {description && !error && <FieldDescription>{description}</FieldDescription>}
      {error && <FieldError match>{error}</FieldError>}
    </FieldPrimitive.Root>
  )
}

function FieldLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return <FieldPrimitive.Label data-slot="field-label" className={cn("text-foreground type-label-small", className)} {...props} />
}

function FieldDescription({ className, ...props }: FieldPrimitive.Description.Props) {
  return (
    <FieldPrimitive.Description
      data-slot="field-description"
      className={cn("text-muted-foreground type-body-small", className)}
      {...props}
    />
  )
}

function FieldError({ className, ...props }: FieldPrimitive.Error.Props) {
  return <FieldPrimitive.Error data-slot="field-error" className={cn("text-destructive-text type-body-small", className)} {...props} />
}

/** Shared control look: Input, Textarea and Select trigger. */
const fieldControl = [
  "w-full rounded-control-lg border-(length:--border-hairline) border-input bg-card px-brax-3 py-brax-2 text-foreground type-body-small",
  "placeholder:text-muted-foreground transition-[border-color,outline-color] duration-(--duration-fast) ease-standard",
  "outline-none focus:outline-(length:--border-focus) focus:-outline-offset-1 focus:outline-ring focus:outline-solid",
  "aria-invalid:border-destructive data-invalid:border-destructive",
  "disabled:cursor-not-allowed disabled:bg-muted data-disabled:cursor-not-allowed data-disabled:bg-muted",
].join(" ")

export { Field, FieldLabel, FieldDescription, FieldError, fieldControl, type FieldProps }
