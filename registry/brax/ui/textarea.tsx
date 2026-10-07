import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"

import { cn } from "@/lib/utils"
import { fieldControl } from "@/components/ui/field"

// Figma: Textarea. Wrap in <Field label="Brief">.
function Textarea({ className, rows = 4, ...props }: React.ComponentProps<"textarea">) {
  return (
    <FieldPrimitive.Control
      data-slot="textarea"
      render={<textarea rows={rows} />}
      className={cn(fieldControl, "min-h-24 resize-y", className)}
      {...(props as FieldPrimitive.Control.Props)}
    />
  )
}

export { Textarea }
