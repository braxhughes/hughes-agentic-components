import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"
import { fieldControl } from "@/components/ui/field"

// Figma: Input. Wrap in <Field label="Goal"> for the label and error hint.
function Input({ className, ...props }: InputPrimitive.Props) {
  return <InputPrimitive data-slot="input" className={cn(fieldControl, className)} {...props} />
}

export { Input }
